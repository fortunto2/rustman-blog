---
type: project
description: "A local index of your Gmail boxes for you and your coding agents: search in milliseconds offline, the inbox sorted into what matters and what to clear, a people graph (who introduced whom), and a check of your domains' SPF, DMARC and DKIM. One Rust binary, one SQLite file, CLI + MCP server + Claude Code skill. Nothing changes a mailbox without --yes."
title: "solomail — Gmail as a local index your agents can search, sort and check"
created: 2026-12-04
updated: 2026-12-24
tags: [project, open-source, mcp, gmail, email, fts5, sqlite, rust, dkim, agents]
project_type: tool
publish: true
feed: true
source_url: "https://github.com/fortunto2/solomail"
github: fortunto2/solomail
index_line: "solomail (Rust, MIT, macOS + Linux): local Gmail index (SQLite FTS5), search 23 ms; `solomail` alone = inbox view (what matters, groups to archive/unsubscribe, --yes to act, undo); people graph (graph, intro, path); `auth` = SPF/DMARC/DKIM key sizes (port of the DKIM census check); optional Jev verdicts; tokens in the OS keystore like `solo secret` (Keychain, libsecret, 0600 file). `send` = draft unless --yes; IMAP and Mailroom boxes; MCP: mail_search, mail_attachment, mail_people, mail_graph, mail_inbox, none changes a mailbox. Story: [[solomail-local-gmail-index]]"
cover: https://rustman.org/covers/project-solomail.webp
---

# solomail

A local index of my Gmail boxes, built so that agents stop paging the Gmail API one message at a
time. One Rust binary and one SQLite file: a search answers in about 20 ms, offline, with no
quota spent, and the MCP server gives Claude Code the same search as a tool.

```bash
brew install fortunto2/tap/solomail        # Apple silicon; elsewhere: cargo install --git https://github.com/fortunto2/solomail
solomail login --account all --from-gws   # or a browser login per box
solomail sync
solomail                                # the inbox: what matters, and what to clear
```

## What it does

- **Search.** Words (English and Russian stems) plus Gmail's operators: `from:` `label:`
  `newer_than:` `has:attachment`, a leading `-` to negate. Each hit carries the Gmail id.
- **The inbox.** `solomail` with no command lists what matters from the last three days, then the
  rest in groups (notifications, promotions, social, old mail, senders to unsubscribe from), each with
  one command. Writes need `--yes`, are logged, and `solomail undo` reverses the last one. Trash is
  Gmail's trash; unsubscribing is the RFC 8058 one-click POST, never a sent mail.
- **People.** A graph from who wrote to whom: a person's contacts both ways, who introduced them
  (`intro`), and the shortest chain of people between two (`path`).
- **Mail authentication.** `solomail auth` checks your own domains as a receiving server would: one
  SPF record, DMARC with a report address, and DKIM key sizes under about 70 common selectors. It is a port
  of the check from our DKIM census of the top million domains. `--contacts 25` runs it over the
  companies you write to most.
- **Sending.** `solomail send` saves a Gmail draft and prints its link; only `--yes` sends it, from
  the box's own address or a verified alias.
- **Other boxes.** An IMAP account (iCloud, Fastmail) and a Mailroom inbox go into the same index;
  Mailroom is read-only.
- **An optional decision model.** `--judge` asks [Jev](https://typesafe.ai) what to do with each new
  message and how much it matters; how far to trust it is in the write-up below.
- **Keys.** OAuth tokens and API keys live in the OS keystore the way `solo secret` keeps them: the
  macOS Keychain, libsecret on Linux, or a 0600 file store. Both tools see the same items.

## Numbers (December 2026, Apple M5)

| | |
|---|---|
| Search | 23 ms |
| First import, 8,060 messages | 447 s |
| Largest box | 400k messages, about 6 h, resumable |
| Inbox view, three boxes | about 3 s |
| `auth` on two own domains | 4.5 s |
| Jev on 98 new messages | about 10 s |

The import speed is Gmail's per-user quota, not the disk.

## For agents

`solomail mcp` serves `mail_search`, `mail_attachment`, `mail_people`, `mail_graph` and `mail_inbox`. None of
them changes a mailbox; an attachment is written to a local cache.
Sending, archiving, trash and unsubscribing stay CLI commands that the person confirms. The repo is a Claude
Code plugin too (`/plugin marketplace add fortunto2/solomail`), with a skill that tells the agent to
search locally first and to show a list before any `--yes`.

How it was built, the token reuse from gws, the quota surprise and the bugs: [[solomail-local-gmail-index]].
It started inside [[project-solograph]], which still offers `mail_search` from this crate.
