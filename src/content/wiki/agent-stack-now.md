---
type: catalog
title: "My agent tool stack now: one current pick per job"
description: "The tools my coding agents use every day (runtime, worktrees, search, memory, browser, compute), rewritten in place when a tool is replaced."
created: 2026-12-06
updated: 2026-12-06
expires: 2027-03-06
tags: [agents, tools, claude-code, catalog, infrastructure]
course_module: 1
course_order: 7
publish: true
index_line: "LIVING page, rewritten in place (review by expires): agent tool per job. Runtime Claude Code (+ Codex); parallel sessions Orca worktrees; memory/search over own work solograph (Rust, SQLite FTS5, no vectors since 26.10.2026); web search built-in WebSearch, SearXNG secondary; real Chrome chrome-devtools-mcp, throwaway Playwright, reusable scripts Webwright; GPU Kaggle T4, CPU Vast.ai; infra Cloudflare via wrangler; analytics superduper-analytics (not PostHog)"
cover: https://rustman.org/covers/agent-stack-now.webp
---

# My agent tool stack now

What the agents use for each job today. Rewritten in place: a replaced tool moves to
"Replaced" with the date and the reason, so this page never needs an archive. Models are
on [[cloud-models-now]] and [[local-models-now]].

## Current picks

| Job | Tool | Notes |
|---|---|---|
| Agent runtime | Claude Code | skills from the solo-factory plugin, hooks run the checks |
| Second runtime | Codex | reads the same skills through `~/.agents/skills` |
| Parallel sessions | Orca worktrees | one worktree per long parallel task, its own `git status`; a view over them all: [[orca-plugins]] |
| Memory over my own work | solograph | one Rust binary: KB, past sessions, symbols, sources; SQLite FTS5 |
| Web search | built-in WebSearch | primary |
| Web search, engine-specific, page as markdown | self-hosted SearXNG | secondary, see [[own-searxng-for-agents]] |
| Browser with my logins | chrome-devtools-mcp | the real Chrome profile |
| Throwaway browser automation | Playwright | fresh profile |
| Reusable web scripts | Webwright | code as the deliverable, see [[webwright-code-as-action]] |
| Free GPU | Kaggle (2x T4) | `solo:kaggle-gpu` |
| Many CPU cores by the hour | Vast.ai | `solo:rent-compute`, box destroyed after |
| Hosting and infra | Cloudflare via wrangler | see [[infra-two-tools]] |
| Product analytics | superduper-analytics (self-hosted) | PostHog dropped |

## Replaced

| Date | Was | Now | Why |
|---|---|---|---|
| 27.10.2026 | code graph in solograph (call edges, FalkorDB era) | Grep inside a repo, solograph for cross-repo | agents asked it nothing structural in four months; Grep matched it on accuracy |
| 26.10.2026 | vector search in solograph | BM25 (FTS5) with RU/EN aliases | slow, stale, ranked junk first |
| 23.11.2026 | SearXNG as primary search | built-in WebSearch | owner's call; SearXNG kept for engine-specific queries |

## How this page is kept

- A tool goes in after it did real work here; a launch post goes to a candidate line at most.
- `expires` is the review date: reviewing moves `updated` and `expires` 3 months forward.

Related: [[agent-harness]], [[tools-and-infrastructure]]
