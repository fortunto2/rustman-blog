---
type: project
description: "MCP server for a portfolio of projects: symbol search across every repository, full-text search over Claude Code sessions, a knowledge base and external sources. 5 core search tools plus brain, mail, metrics and people tools, on SQLite: no graph database, no embeddings."
title: "solograph — portfolio index and agent memory over SQLite"
created: 2026-02-07
updated: 2026-12-24
tags: [project, open-source, mcp, fts5, sqlite, tree-sitter, rust, agent-memory, company-brain]
course_module: 2
course_order: 4
project_type: tool
publish: true
source_url: "https://github.com/fortunto2/solograph"
github: fortunto2/solograph
index_line: "solograph: one Rust binary — symbol search across 68 projects (77 in Oct) + FTS5 over sessions/KB/sources, 5 core search tools (12 until 0.17) plus brain_start, capture, mail, metrics and people search, the same reads as CLI commands, HTTP for sources. Vectors out in 0.7 (0/40 recall, 14 s cold); structural graph out in 0.8 (0 structural questions in 4 months); the Python duplicate out in 0.9; KB search, link graph and prompt hint on one index (Oct 2026), Russian→English via an alias table: 0→21/22 in top 5; 0.18-0.21: brain_start + capture (kind, topic) when the KB has a brain: section, alwaysLoad, usage --json asked_again (28 of 366, 8%), mcp-http read-only unless SOLOGRAPH_MCP_WRITE=1; 0.22-0.23: mail_search over a local Gmail index, moved to its own repo solomail"
cover: https://rustman.org/covers/project-solograph.webp
---

# Solograph

MCP server for a portfolio of projects: one index of every repository's definitions and packages, plus full-text search over Claude Code session history, a markdown knowledge base, and indexed external sources (YouTube, ProductHunt, TrustMRR, Telegram). Everything is SQLite with FTS5, and all of it is one Rust binary: the MCP server, every read as a command, an HTTP API for the sources, the nightly scan. Python is left only for the scrapers.

Build it from source with a Rust toolchain. As of 2026-12-24 the prebuilt binaries on the releases page stop at 0.17.2 (2026-10-30), older than what this page describes, and the PyPI package `solograph` is the old code-graph server.

```bash
cargo install --git https://github.com/fortunto2/solograph solograph --root ~/.solo
claude mcp add -s user solograph -- ~/.solo/bin/solograph
CODEGRAPH_SCAN_PATH=~/projects ~/.solo/bin/solograph scan   # registry + portfolio index; the folder that holds your checkouts
~/.solo/bin/solograph symbols "montage profile"  # the same reads the agent gets, --json for its exact output
```

## 5 core search tools, plus brain_start, capture, mail, metrics and people search

The five below are always listed. The rest appear only where their data exists: `brain_start`
and `capture` with a `brain:` section, five mail tools with a mail index, and the metrics and
people tools with their databases.

| Tool | What it answers |
|------|-----------------|
| `session_search` | Every past prompt and answer, including transcripts Claude Code already deleted. The session asking is left out; a result's `session_id` reads that session's passages for the query |
| `kb_search` | Markdown knowledge base: title and summary fields above the body, `path` to scope it (`wiki/`), `expand_graph` for up to 3 pages linked by `[[wikilinks]]`; Russian words reach English pages through the KB's alias table |
| `symbol_search` | Where something is defined, across every project: "montage profile" finds `resolve_montage_profile` and `MontageProfile`. With `mode: "map"` and a `project`: a repo map, that project's files ranked for the question, each with the `line: signature` of its definitions, cut to `budget` tokens (0.24) |
| `source_search` | YouTube transcripts (timestamped links), ProductHunt, TrustMRR, Telegram; `related` for videos sharing topics, no query for the sources and topics |
| `project_info` | All projects with stacks and counts, one project's make-up (stack, languages, layers, dependencies), or who uses a package |

Web search lives in a separate searxng MCP server, so a broken import in one cannot take the other down.

## Two more when the knowledge base is a brain (0.18-0.21)

When a KB's `.solograph.yaml` has a `brain:` section, the server offers two more tools, the
entry and the write path of a [[company-brain]]:

| Tool | What it does |
|------|-----------------|
| `brain_start` | Returns the orient file: the map of what lives where, how to read it, how to write back, and tonight's state (open topics, captures from agents, what moved). Called once before work |
| `capture` | Writes one new note into the capture folder, signed with the client's name: `kind` note, decision, finding, handoff or idea; optional `topic`, a registry topic the note then shows under. Append-only, nothing existing is edited |

Both load with the session (`anthropic/alwaysLoad`, 0.19), as `session_search` and `kb_search` do,
because an agent does not go looking for a tool it does not know it has. `solograph mcp-http`
(0.19) serves the same tools over HTTP for agents that cannot start a process; since 0.21 it is
read-only unless `SOLOGRAPH_MCP_WRITE=1`.

`solograph usage --json` (0.20) lists the searches asked again and the ones that found nothing, the
signal the brain's nightly loop reads; what it said is in [[company-brain]].

## Mail, from solomail (0.22-0.23)

`mail_search` searches my Gmail boxes in a local index: one SQLite FTS5 file, 23 ms a search,
read-only. It was built here as `solograph mail` (0.22), then moved into its own repo,
[solomail](https://github.com/fortunto2/solomail) (0.23), which solograph uses by git tag. It is
offered only on stdio and only once the index exists; `mcp-http` never serves mail. The story and
the numbers: [[solomail-local-gmail-index]].

## Metrics and people (0.23.8, 0.23.12)

`metrics_digest`, `metrics_query`, `hypotheses` and `youtube_fresh` read a local metrics database
that a collector outside this repo fills; `people_search` reads a people database. All read-only,
stdio only.

## How it works

- **Portfolio:** tree-sitter reads function, class and protocol definitions from 15 languages; manifests give the packages. Symbol names are indexed by their words (camelCase and snake_case split), so a phrase finds every spelling, and a definition in a sibling repository shows up next to the one in front of you. A scan re-reads a file only when its mtime or size changed: all 77 projects of October from scratch in 38 seconds, an untouched portfolio in about 7 (68 projects, 85,900 symbols on 18 November).
- **Search:** SQLite FTS5, BM25, Snowball stems for Russian and English sent as prefix terms. The session and knowledge base indexes stat their source files before answering, so they need no reindex step; the symbol index is as fresh as the last `scan`, run by hand or nightly.

## What was cut, and what replaced it

solograph started as a FalkorDB code graph with vector search on top, served by Python. In October 2026 all of it was measured on the live machine and most of it went: the vectors in 0.7 (0 of 39 known sessions in the top 5 against 32 for FTS5, because their index was stale: ranking on a fresh one was never compared), the call graph in 0.8 (no structural question in four months), the Python copy of the tools in 0.9 (the two drifted, and `session_search` had failed on every call for seven weeks). The tables, the codegraph benchmark, the ranking and knowledge-base evals and the method are in [[solograph-rebuilt-one-binary]]. Since then:

**0.17: twelve tools to five.** Claude Code defers MCP tools by default, so a session starts with tool names and the server's instructions, nothing else. solograph sent no instructions and twelve names, four of them `codegraph_*` for a graph gone since 0.8. In two months of transcripts 56 of 72 calls went to four of the twelve, and in October agents searched in 12 of 681 sessions. Similar tools had converged on 2-5 (episodic-memory, qmd, claude-context), so now there are five, named after the question, with 848 characters on when to use each, the two memory tools loaded with the session, and compact JSON (13-46% smaller). And the session doing the search no longer answers itself: it was first in 7 of 18 agent searches, because its prompt holds the very words searched for.

`solograph usage` opens with five numbers, from agent calls only (scripts made 47 of the first 58 logged calls): reach (sessions that searched), hints followed, found, opened (a returned file or session used before the next prompt) and retried within two minutes. Before 0.17: reach 1.8%, found 69% (13 of 45 searches were errors: a month of a broken Python server nobody counted), opened 35%, retried 18%. A small A/B (five prompts that lean on earlier work, one run each): the agent called solograph on 1 of 5 with 0.16 and 5 of 5 with 0.17, answers right in both, $0.30 vs $0.32 a prompt. With 0.16 it grepped the wiki, which held the answers: for notes grep is the competitor, and solograph's own ground is the sessions.

0.17.1 fixed two things a live run found and the tests could not. Claude Code 2.1.312 speaks the stateless MCP protocol (2026-07-28), with no `initialize`, so the log had recorded no client for any real call while the contract test, still doing the old handshake, passed. And reading a found session by an 8-character prefix of its id counted as not opened; a prefix of 6 or more now counts.

**0.24: a repo map, because a measurement asked for one.** Twenty hard "where is X" questions from real sessions in a large TypeScript and Python repository, one headless run per arm. Grep alone found 0.90-1.00 of the answers. A list of matching definitions (plain `symbol_search`) added nothing and cost 12% more. A query-ranked map of files with their signatures took 1.9 tool calls off each question (-40%) and a quarter of the tokens at equal recall. A model-written summary index and embeddings lost, so they were not built.

The map is `symbol_search` with `mode: "map"` (`solograph symbols --map "<question>" --project X`): files ranked by how their path and definition names match the question, lifted by how many other files mention what they define, cut to 2700 tokens. Use it as the first call in a repository you have not read; with a known name plain search or Grep is still the tool. On 195 projects (30.7k files, 195k definitions) it took the store from 29.8 to 66.6 MB and answers in 9-11 ms. On 16 questions about solograph itself the answer file is in the map 16 times, in the first three 13. The first rerun of the eval inside solograph, at 3000 tokens, read recall 1.00 and half the tool calls with output a tenth heavier than the prototype, hence 2700; whether the -40% holds there is still open.

The lesson is not "vectors are bad" or "graphs are bad". It is that an index nobody measures drifts silently, and that a feature nobody calls is cost without benefit. The same convergence shows up across the [[code-graph-mcp-landscape|code-graph tools on GitHub]]: tree-sitter + SQLite FTS5, embeddings optional.

## Sessions as an archive

Claude Code keeps transcripts 30 days. The session index keeps their text after that, marked `transcript: deleted`; live ones come with a `claude --resume` command. Transcripts are append-only, so a grown one is read from its last byte offset: live transcripts reach 400 MB, and a resync costs ~10 ms. Batch runs from temp directories (`claude -p` from `/tmp`, agent scratchpads, 322 of 633 transcripts here) are left out; a folder with `.solograph-private` or Spotlight's `.metadata_never_index` keeps its sessions out entirely.

## The knowledge base: one engine

One index serves `solograph kb [--pages]`, `solograph kb-graph` (hubs, orphans, broken links, pages missing from the catalog, backlinks; `--check` fails on any, and that exit code is the pre-commit gate) and `solograph kb-hint --hook`, the UserPromptSubmit hook. The engine knows no KB's layout: a KB states it in `.solograph.yaml` (`kb: pages, stacks, exclude`). Without a `path` the whole KB and the wiki take turns in the results, so a Russian question still reaches its English page in the top 5 for 16 of 22 test questions; scoped to `wiki/`, 21 of 22.

## Why it matters

As a [[agent-memory-architecture|memory system]]: episodic memory (session_search), reference memory (kb_search), and a map of everything already written across the portfolio (symbol_search), which is how [[decision-traces-compound|past decisions compound]] instead of being rewritten.

## Links

- [[solograph-rebuilt-one-binary]] — the write-up: what was cut, what was borrowed from which repositories, how to set up your own
- [GitHub](https://github.com/fortunto2/solograph) — MIT, one Rust binary; the scrapers stay a Python CLI
- [[agent-stack]] — where solograph sits in the whole system, and the series
- [[codegraph-guide]] — usage guide
- [[code-graph-mcp-landscape]] — the tools solograph sits among, October 2026
- [[graphify-vs-solograph]] — the closest competitor and what to take from it
- [[agent-toolkit-landscape]] — where solograph fits in the ecosystem
- [[e-means-kmeans-replacement]] — k-means for a vector index, only once the KB passes ~10^6 vectors
