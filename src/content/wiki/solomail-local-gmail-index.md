---
type: concept
title: "solomail: my Gmail boxes as a local SQLite index my agents search in 20 ms"
description: "Why I stopped letting agents page the Gmail API and built solomail, a local index of three Gmail boxes in one SQLite FTS5 file: how sync works (full import, history.list, expired-cursor resync), reusing gws's token narrowed to one scope, the quota that made one box 6x slower than another, and the bugs found on the way."
created: 2026-12-04
tags: [solomail, gmail, email, search, sqlite, fts5, rust, mcp, agents, claude-code, oauth]
publish: true
feed: true
github: fortunto2/solomail
learned_from: "Session 4 Dec 2026: building the mail index inside solograph 0.22, importing three mailboxes, then moving it into its own repo (solomail 0.1.0-0.1.2, solograph 0.23). Numbers measured on an M5 MacBook."
index_line: "solomail (Rust, MIT): local Gmail index, SQLite FTS5, CLI + MCP (mail_search, mail_people, mail_graph, mail_inbox; all read-only). 0.2: `solomail` alone = inbox view (what matters + groups to archive/unsubscribe), writes only with --yes, logged, undo; optional Jev verdicts (its importance beats its action); `solomail auth` = port of the DKIM census check (SPF, DMARC, DKIM key sizes over DoH) + Claude Code skill. Search 23 ms vs ~2.5 s per gws get; 8,060 msgs imported in 447 s (18/s), 83 MB. Sync: historyId first, queue table (resumable), history.list, 404 = expired cursor -> resync. --from-gws reuses gws's refresh token, access narrowed per refresh to gmail.readonly or gmail.modify alone (invalid_scope otherwise). Quota: a 2026 GCP project has 'Total Query Cost' 6000/min/user, ~3 full gets/s; rate= leaves gws room. Bugs: mcp-http would have served mail, deferred SQLite tx -> database is locked, macos-14 runners gone."
cover: https://rustman.org/covers/solomail-local-gmail-index.webp
---

# solomail: my Gmail boxes as a local index my agents search in 20 ms

## The short version

My agents read my mail a lot: a visa timeline, what a vendor promised, who introduced whom. Until today every one of those questions went through the Gmail API with [[gmail-cli-several-mailboxes-gws|gws]]: list, then one `get` per message, about 2.5 seconds each, and a 16-message answer took 40 seconds. The same mail got read again the next day.

Now the three mailboxes sit in one SQLite file on my laptop, and a search takes 23 ms. The tool is [solomail](https://github.com/fortunto2/solomail), one Rust binary, open source, MIT. The first version, the one in this table, only read: every result carried the Gmail message id, and labels, archiving and replies stayed with gws.

| | Through the Gmail API | solomail 0.1 |
|---|---|---|
| One search with 16 results and bodies | ~40 s | 23 ms |
| Works offline | no | yes |
| Quota spent per search | 5+ units per message | none |
| Can change a mailbox | yes (that is the risk) | no |

## What it does

```bash
solomail search "invoice from:stripe newer_than:60d"   # Gmail operators work
solomail thread <id>                                   # a whole thread, bodies included
solomail people acme.com                               # who wrote, who I wrote to, two-way threads
solomail sync                                          # seconds, every 30 minutes from launchd
```

Words are BM25 over English and Russian stems: every word must match first, and any word counts if that finds nothing. The operators I actually use (`from:`, `label:` by my label's name, `is:unread`, `has:attachment`, `after:`, `newer_than:`, `account:`) are translated into SQL filters, so a filter alone also works: `is:unread newer_than:1d` lists today's unread mail.

`people` came almost for free. Every address on every message is a row, so "who do I actually correspond with" is one query: messages from them, messages from me to them, and threads where both of us wrote.

For agents it is an MCP server over stdio plus a Claude Code skill in the repo. In my setup, [[project-solograph]] also serves `mail_search`, so the agents don't need a second server.

## How the sync works

```mermaid
flowchart LR
  A[getProfile: historyId] --> B[list every id]
  B --> C[queue table: what the index lacks]
  C --> D[8 workers: messages.get]
  D --> E[(SQLite FTS5)]
  E --> F{next run}
  F -->|history.list from the cursor| G[adds, deletes, label changes]
  F -->|404: cursor expired| B
```

- **Full import.** Read the mailbox's `historyId` before listing, so whatever arrives during a long import is replayed later. Every missing id goes into a queue table, and workers fetch it in batches of 200, one transaction per batch. If the import is cut off, the next run resumes from the queue. My largest box has 400k messages, and that matters.
- **Incremental.** `history.list` from the stored cursor returns added, deleted and relabelled messages. The cursor moves only once the queue is empty, and every step is idempotent, so a run cut short replays safely. Most runs take under 2 seconds.
- **Expired cursor.** Gmail keeps history for about a week. A 404 there is not an error, it means: list again, drop what is gone, fetch what is new, and refresh the labels of the rest with a cheap `format=minimal` get. I took this reading of the API from [mxr](https://github.com/planetaryescape/mxr), a Rust mail client, and copied no code.
- **What is stored.** Headers, labels and addresses, plus the body as plain text. HTML is turned into text, quoted `>` lines are dropped so a phrase is found in the message that said it, bodies are capped at 64 KB, and secrets are redacted with the same rules as solograph's other indexes. Spam and trash stay out.

## Reusing the token gws already had

The plan was a browser consent per mailbox with `gmail.readonly` and nothing else. Then I asked whether it could just take the token that already exists. It can: `gws auth export --unmasked` prints gws's refresh token, and `solomail login --from-gws` pipes it straight into the Keychain without printing it.

There was a catch. gws's grants are wide (Drive, Calendar, `gmail.modify`), and none of them includes `gmail.readonly`. You can narrow a token at refresh time by passing `scope=`, but Google narrows only to scopes that were granted verbatim: asking for `gmail.readonly` from a `gmail.modify` grant returns `invalid_scope`. So every access token solomail makes is narrowed to `gmail.readonly` if possible, otherwise to `gmail.modify` alone. A token that comes back any wider is refused. Drive and Calendar are cut off either way, and the code only ever issues GETs. If you want a token that is read-only at Google's end, the browser login is still there.

## Quota: one box ran 6 times slower than another

The company box imported at 18 messages a second. The personal one crawled at 3, and while it ran, gws on the same account started getting 403s, which would have broken my hourly inbox sweep.

My first guess was a low quota on that Google Cloud project. The Service Usage API said otherwise: the standard 15,000 "Queries" per minute per user. Next to it, though, was a second limit, "Total Query Cost", set to 6,000 per minute per user. A full message get costs about 30 of those units, which works out to roughly 3 a second. Cloud Monitoring showed solomail was the only caller (2,505 successes and 1,795 rate-limit refusals in two hours), and adding workers only made it worse through backoff. I couldn't read the limits of the fast box's project (a 2024 one, owned by another account), only see that it ran at 18 a second. So `rate = 2.5` in the account's config paces all workers together, and gws keeps its share. That box needed 3.4 hours, once.

## Bugs found on the way

- **solograph's HTTP server would have served my mail.** With the write flag on, `mcp-http` built the same full server as stdio, so the mail tool would have been reachable from other machines. Now mail is offered only over stdio, and a test pins it.
- **`database is locked` after hours of import.** Two syncs were writing to one file. A deferred SQLite transaction that reads and then writes gets `SQLITE_BUSY` at once when another process wrote in between, and `busy_timeout` doesn't help in that case. The fix is IMMEDIATE transactions, plus a lock file per account so a scheduled run skips a box that is still importing.
- **GitHub's `macos-14` runners are gone.** Every CI run of the new repo was "cancelled" in 0 seconds with "configuration not supported". solograph's release workflow had the same line and would have failed at the next tag.

## 0.2: from search to a morning pass over the inbox

Search was the start. What I actually do with mail every morning is decide what matters and clear the rest, so `solomail` with no command now does that: the messages that matter from the last three days, then the rest in groups (notifications, promotions, social, old, senders to unsubscribe from), each with one command. On my three boxes that morning: 98 new, 3 that mattered by the rules alone.

The rules are plain. A message matters if it is from someone I write to, in a thread I answered, under a label I listed as important (`[inbox] important = ["Finance", "Gov", ...]`), or Gmail marked it. Nothing changes without `--yes`. Without it every command prints what it would do; with it the change is logged and `solomail undo` reverses it. The plan the view showed is saved, and `apply` does exactly that plan, never newer mail that arrived in between.

`--judge` adds a decision model ([Jev](https://typesafe.ai)): reply, read, archive, unsubscribe or trash, plus how much it matters. 98 messages took about 10 seconds. It is useful, and it is wrong in a way worth knowing about. It called a failed-payment notice "archive", and a Google security alert "trash" with p 0.87. Both are routine in form and important in content. So its importance score weighs more than its action, and nothing with an important label or a high importance is ever suggested for the trash. With that, 8 of 98 came out as mattering, and the failed payment was at the top.

`solomail auth` came from a paper we are publishing on DKIM keys. It is a port of the census's own check: one SPF record and no `+all`, DMARC with a report address, and the DKIM keys under 58 common selectors with their sizes. My two own domains took 4.5 seconds and were clean. Then I ran `--contacts 25`, the domains of the 25 companies I write to most. That took 46 seconds and turned up 1024-bit keys, missing DMARC records and one domain with two SPF records, which receivers treat as an error. The people I trade invoices with are the ones whose mail is easiest to forge.

Two fixes since. A leading minus did nothing: `-from:noreply` went into full-text search as the words "from" and "noreply", so on a slice of 670 messages, 131 of them from noreply, the query returned 75 instead of 539. Now a minus negates an operator or a word, as in Gmail. And tokens moved from "the macOS Keychain" to "the OS keystore", on the same conventions as my `solo secret` tool: Keychain on a Mac, libsecret on Linux, a 0600 file store elsewhere. Both tools see the same items, and CI now runs on Linux as well.

Later versions send mail (a draft unless `--yes`), fetch attachments and read IMAP boxes. The current state is on [[project-solomail]].

## From a module to its own repo

It started as `solograph mail` inside [[project-solograph]], and it worked there. It moved out because mail search is useful to people who don't want a code index, and a public repo with its own skill and MCP server is easier to pick up than a subcommand of something else. solograph now depends on it by git tag, so there is one copy of the code. The last time I kept two copies of something (a Python and a Rust session search), one of them stayed broken for seven weeks.

Setup and every flag: [the README](https://github.com/fortunto2/solomail).
