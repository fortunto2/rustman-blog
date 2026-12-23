---
type: catalog
title: "Graphify vs Solograph: a code graph or a portfolio index"
description: "Graphify builds an explainable tree-sitter graph of one repository; Solograph dropped its own graph and vectors in October 2026 and keeps search across many repositories and past sessions. Which to run, and what still transfers."
created: 2026-07-29
updated: 2026-12-24
expires: 2027-01-06
tags: [agents, code-graph, memory, retrieval, tree-sitter, solograph, graphify, comparison]
publish: true
source_url: "https://github.com/Graphify-Labs/graphify"
index_line: "Graphify (Apache-2.0/MIT, tree-sitter 36 grammars, no embeddings, edges tagged EXTRACTED/INFERRED, git merge driver, PreToolUse hook on file reads; read Jul 2026) vs solograph 0.25 (SQLite FTS5 only: no graph since 0.8, no vectors since 0.7, no Cypher). Graphify for depth in one repo, solograph for cross-repo symbols and session history"
cover: https://rustman.org/covers/graphify-vs-solograph.webp
---

# Graphify vs Solograph

[Graphify](https://github.com/Graphify-Labs/graphify) (Apache-2.0 OR MIT) parses code with tree-sitter into a graph an agent queries instead of grepping. I wrote this comparison in July 2026, when [[project-solograph|Solograph]] was also a code graph (FalkorDB, Cypher, embeddings, 15 MCP tools). That version is gone. Vectors went in 0.7 and the graph in 0.8 (October 2026), and 0.17 cut the tool set. The July version advised keeping embeddings for the Russian-language knowledge base; in October they were dropped anyway, on the measurements in [[solograph-rebuilt-one-binary]]. The Graphify facts below are as read in July and were not re-checked.

## Side by side

| | Graphify (Jul 2026) | Solograph 0.25.0 (24 Dec 2026) |
|---|---|---|
| Store | `graph.json` file | SQLite FTS5 files |
| Embeddings | none, by design | none |
| Code structure | calls, imports, paths, communities (Leiden) | symbol definitions and packages, no call graph |
| Scope | one corpus | many repositories |
| Past agent sessions | no | `session_search` |
| Notes and sources | docs, PDFs, images via a model; audio and video via local faster-whisper | `kb_search`, `source_search` |
| Edge provenance | every edge `EXTRACTED` or `INFERRED` | no edges |
| Freshness | post-commit and post-checkout hooks, a git merge driver for `graph.json` | symbols: nightly or manual `solograph scan`; KB and sessions: checked before each answer |
| Languages | 36 tree-sitter grammars | 15 |

Their benchmark: LOCOMO (n=300) recall@10 of 0.497 against mem0 at 0.048 and supermemory at 0.149. Their harness, their numbers, untested here, and a memory benchmark used to argue about code retrieval.

## What still transfers

- **Tag every edge with provenance.** `EXTRACTED` (literally in the source) against `INFERRED` (resolved by the tool) lets an agent weigh "X calls Y". Worth copying into any graph we build again.
- **A PreToolUse hook on file reads.** It points the agent at the index before a `Read`, and in strict mode blocks the first raw read. A rule in CLAUDE.md asks; a hook makes ignoring it inconvenient ([[agent-mistake-fix-harness]]).
- **Rebuild on git events.** It would still help our symbol index, which is only as fresh as the last scan.

Committing the graph, and the merge driver that goes with it, solves a problem a local database does not have. Sending docs and images to a model is wrong for private folders ([[privacy-as-architecture]]).

## Which to run

- **One unfamiliar repository, structural questions (who calls what, paths, subsystems):** Graphify. Solograph answers none of them, and inside one repository Grep was enough in our measurement ([[code-graph-mcp-landscape]]).
- **"Where did I already write this", across repositories and past sessions:** Solograph.
- **Both** is coherent: they share no storage.

## Caveats

Open core with a commercial upsell — "Graphify Enterprise" is on a waitlist at graphify.com as an always-on layer across meetings and files. The CLI itself is fully open with visible extraction code and no telemetry, so the downside risk is the usual one: the open core stops getting the interesting features. Note also the package-name trap: PyPI package is `graphifyy` (double y), CLI is `graphify`, and at least two lookalike domains serve the same pitch — verify you're installing from the real repo.

Star counts are meaningless here. Three sources reported 76K, 97K, and 98K on the same day.

## Links

- [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify): the repo
- [[project-solograph]]: our portfolio index and session memory, with the numbers behind each cut
- [[codegraph-guide]]: the symbol and package index
- [[code-graph-mcp-landscape]]: the rest of the field
- [[agent-toolkit-landscape]]: where both sit in the ecosystem
