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
~/.solo/bin/solograph scan                       # registry + portfolio index
~/.solo/bin/solograph symbols "montage profile"  # the same reads the agent gets, --json for its exact output
```

## 5 core search tools, plus brain_start, capture, mail, metrics and people search

The five below are always listed. The rest appear only where their data exists: `brain_start`
and `capture` with a `brain:` section, four mail tools with a mail index, and the metrics and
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
read-only unless `SOLOGRAPH_MCP_WRITE=1`. I built that remote entry and switched it off the same
day: nothing used it.

`solograph usage --json` (0.20) lists the searches asked again (`asked_again`: the next search of
the same tool on the same question) and the agent searches that found nothing. That is the signal
the brain's nightly loop reads: over 14 days to 17 November, 366 agent searches, 99% found
something, 28 (8%) were the same question asked again.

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

## What was cut, and the numbers behind it

solograph started as a FalkorDB code graph with vector search on top. In October 2026 both were measured on the live machine, and both went.

**0.7: the vectors.**

| | Vector version | FTS5 version |
|---|---|---|
| Session search, 39 known-answer sessions, found in top 5 | **0** | 32 |
| Why | index held 640 sessions, disk 633, **overlap zero**: Claude Code deletes transcripts after 30 days and nothing re-read the disk | syncs before every search; deleted transcripts stay as archive |
| KB search, cold | 14 s, top hit always "relevance 1.0" (it was rank position), first result for "tree-sitter code graph" an Amazon page snapshot | 66 ms, BM25 score, hidden dirs skipped |
| Source search | hung past 120 s | 16 ms median |

**0.8: the structural graph.** 781k call edges, imports, inheritance, session→file and git edges. In four months agents asked it nothing structural: five calls in total, every one "list the projects" or stats. Grep answers those questions as well. A benchmark on video-analyzer (1,100 files, Rust + Swift), `claude -p` with a dedicated code-graph MCP ([colbymchenry/codegraph](https://github.com/colbymchenry/codegraph)) against plain Grep/Read, answers checked against ripgrep:

| Question | Accuracy | Cost (median) | Tool calls |
|---|---|---|---|
| Call chain to `plan_montage` | same, 4/4 each | $1.73 vs $2.07 | 16.5 vs 25 |
| Impact of changing `resolve_montage_profile` | same, 4/4 each | $0.69 vs $0.65 | — |

A 16% saving on one kind of question did not justify a second tool and a second index per repository. What grep cannot do is look across repositories, so that is what stayed. The environment went from 862 MB (torch, FalkorDB) to 89 MB.

Other things the review found: `session_search` had failed on every MCP call for seven weeks (a `-> list[dict]` annotation on a function returning a dict; its tests never went through the protocol); the nightly refresh had scanned zero projects for 70 nights after Homebrew dropped PyYAML from its python, and logged "done" each time; `codegraph_query` accepted writes; 40 checkouts were missing from the registry.

**0.17: twelve tools to five.** Claude Code defers MCP tools by default, so at the start of a session the agent sees tool names and the server's instructions, nothing else. solograph sent no instructions and twelve names, four of them `codegraph_*` for a graph gone since 0.8. Two months of transcripts from both profiles: 72 calls, 56 of them to `session_search`, `kb_search`, `symbol_search` and `source_search`; `codegraph_shared` and `source_related` none, `web_fetch` one. In October agents searched in 12 of 681 sessions. The fix copies what similar tools converged on (2-5 tools: episodic-memory, qmd, claude-context): five tools named after the question, 848 characters of instructions saying when to use each, the two memory tools loaded with the session, compact JSON (13-46% smaller), `web_fetch` dropped with its HTTP stack (3 MB of binary). And the session doing the search no longer answers itself: it was first in 7 of 18 agent searches, because its prompt holds the very words searched for.

`solograph usage` now opens with five numbers, from agent calls only (scripts made 47 of the first 58 logged calls): reach (sessions that searched), hints followed, found, opened (a returned file or session used before the next prompt) and retried within two minutes. Before 0.17, from transcripts with the same definitions: reach 1.8%, found 69% (13 of 45 searches were errors: a month of a broken Python server nobody counted), opened 35%, retried 18%. A first A/B before any log (five prompts that lean on earlier work, `claude -p` from a temp directory, one run each): the agent called solograph on 1 of 5 with 0.16 and 5 of 5 with 0.17, answers right in both, $0.30 vs $0.32 a prompt. With 0.16 it grepped the wiki, which held the answers: for notes grep is the competitor, and solograph's own ground is the sessions.

0.17.1 fixed two things a live run found and the tests could not. Claude Code 2.1.312 speaks the stateless MCP protocol (2026-07-28): no `initialize`, the client's name rides in each request's `_meta`, so the log had recorded no client for any real call while the contract test, still doing the old handshake, passed. And an agent that read a found session by an 8-character prefix of its id, as the tool description allows, scored 0 of 2 on opened; a prefix of 6 or more now counts. Search itself did not move: the top 5 of 199 known-answer queries are identical in 0.16 and 0.17.

**0.24: a repo map, because a measurement asked for one.** Twenty hard "where is X" questions from real sessions in a large TypeScript and Python repository, one headless agent run per arm: grep alone already found 0.90-1.00 of the answers; a list of matching definitions (plain `symbol_search`) added nothing and cost 12% more; a query-ranked map of files with their signatures took 1.9 tool calls off each question (-40%) and a quarter of the tokens at equal recall. A model-written summary index and embeddings were in the same run and lost, so they were not built. The map is `symbol_search` with `mode: "map"` (`solograph symbols --map "<question>" --project X`): files ranked by how their path and definition names match the question, lifted by how many other files of the project mention what they define, cut to 2700 tokens (3000 until the first rerun of that eval: recall 1.00, tool calls halved, output a tenth heavier than the prototype). Use it as the first call in a repository you have not read, then Read the lines it points at; with a known name plain search or Grep is still the tool. Cost on 195 projects (30.7k files, 195k definitions): the store 29.8 → 66.6 MB, a scan from scratch no slower (40 → 34 s, each file read once), a map in 9-11 ms. On 16 questions with a known answer file in solograph itself the answer is in the map 16 times, in the first three 13. Whether it repeats the -40% inside solograph is the open number: the rerun of that eval arm.

**0.9: the second implementation.** For a day after the Rust port the same 12 tools existed twice, in Rust (serving MCP) and in Python (the CLI). Two implementations of one search drift, and drift is what kept `session_search` failing for seven weeks, so every read moved into the binary and Python kept only what writes the sources index: 11 modules and 17 dependencies gone, the Python environment 97 → 34 MB. The tests that remain are the contract itself — the real scrapers write a store, the real binary reads it.

Session ranking was measured on the way, on 37 sessions with a known answer:

| Ranking | recall@1 | recall@5 |
|---|---|---|
| any word, BM25 (0.8) | 26 | 30 |
| **all words first, then any (0.9)** | **29** | **32** |
| title weighted ×10 instead of ×3 | 24 | 30 |
| recency boost | 26 | 30 |

Ranking all words first surfaced the long sessions that contain every word, and FTS5's `snippet()` tokenises a whole 3–4 MB transcript to pick its fragment. Ranking from the index alone and building snippets only for the rows returned took the CLI query from 2–3 s to 70 ms.

The lesson is not "vectors are bad" or "graphs are bad". It is that an index nobody measures drifts silently, and that a feature nobody calls is cost without benefit. The same convergence shows up across the [[code-graph-mcp-landscape|code-graph tools on GitHub]]: tree-sitter + SQLite FTS5, embeddings optional.

## Sessions as an archive

Claude Code keeps transcripts 30 days. The session index keeps their text after that, marked `transcript: deleted`; live ones come with a `claude --resume` command. Transcripts are append-only, so a grown one is read from its last byte offset: live transcripts reach 400 MB, and a resync costs ~10 ms. Batch runs from temp directories (`claude -p` from `/tmp`, agent scratchpads, 322 of 633 transcripts here) are left out; a folder with `.solograph-private` or Spotlight's `.metadata_never_index` keeps its sessions out entirely.

## The knowledge base: one engine

Until Oct 2026 the same wiki was indexed four times: solograph for `kb_search`, a Python FTS index for `make wiki-search`, a third for the prompt hint, and a JSON link graph a script rebuilt (it sat at 36 nodes for eight months while the wiki passed 160 pages). Now one index serves all of it, synced before every call: `solograph kb [--pages]`, `solograph kb-graph` (hubs, orphans, broken links, pages missing from the catalog, backlinks; `--check` fails on any, and that exit code is the pre-commit gate), and `solograph kb-hint --hook`, registered as the UserPromptSubmit hook itself.

The engine knows no KB's layout: a KB states it in `.solograph.yaml` (`kb: pages, stacks, exclude`). Here that excluded a gitignored client checkout that was 949 of the 1187 directories every sync walked:

| | before | after |
|---|---|---|
| KB search, median | 60-70 ms | 12 ms |
| MCP `kb_search` | 48 ms | 15 ms |
| prompt hook, end to end | 74 ms (a Python wrapper, then the binary) | 19-35 ms (the binary, syncing only `wiki/`) |

Each layer was kept only with its measured delta, as an earlier knowledge agent of mine did, on a known-answer set (`scripts/kb_eval.py`):

| Layer | body words, top-1 /40 | summary words, top-1 /25 | real agent queries, top-1 /10 | Russian → English page, top-5 /22 |
|---|---|---|---|---|
| title + body index (before) | 29 | 18 | 7 | 0 |
| title / summary fields / body, BM25 2-2-1, file name as a field | 31 | 22 | 7 | 0 |
| + alias table, one way | 31 | 22 | 8 | 4 (21 with `path wiki/`) |

Body-word top-5 lost one query (38 → 37, a rank 5 that became 7) with the field split itself: it happens at weights 1-1-1 too. The alias table first expanded both ways and sent English queries to Russian documents (top-1 31 → 24); one way, from other spellings to the term the wiki writes, left every English set untouched. Over the whole KB a Russian question still lands on Russian docs first, which is why the wiki tools scope to `wiki/`.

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
