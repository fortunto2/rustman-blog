---
type: catalog
title: "My agent tool stack now: one current pick per job"
description: "The tools my coding agents use every day (runtime, worktrees, search, memory, browser, compute) and who does which piece of work, rewritten in place when something is replaced."
created: 2026-12-06
updated: 2026-12-24
expires: 2027-03-06
tags: [agents, tools, claude-code, catalog, infrastructure]
course_module: 1
course_order: 7
publish: true
index_line: "LIVING page, rewritten in place (review by expires): agent tool per job AND who does the work (main session / subagent / Orca worktree / swarm task / swarm ask to another model: rule and cost of each). Runtime Claude Code; Codex GPT-6.3 Astra default worker for whole tasks since 22.12.2026 (swarm ask --model astra); parallel sessions Orca worktrees; memory/search solograph (Rust, SQLite FTS5, no vectors); web search built-in WebSearch, SearXNG secondary; running Chrome chrome-devtools-mcp --autoConnect, throwaway Playwright, reusable scripts Webwright; GPU Kaggle T4 (solo:rent-compute), CPU Vast.ai; infra Cloudflare via wrangler; analytics superduper-analytics (not PostHog)"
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
| Second model and runtime | Codex (GPT-6.3 Astra) | default worker for whole tasks (see below); reads only part of the skills through `~/.agents/skills` (33 of 76 linked, 24.12.2026) |
| Parallel sessions | Orca worktrees | one worktree per long parallel task, its own `git status`; a view over them all: [[orca-plugins]] |
| Memory over my own work | solograph | one Rust binary: KB, past sessions, symbols, sources, mail, product metrics, people; SQLite FTS5 |
| Web search | built-in WebSearch | primary |
| Web search, engine-specific, page as markdown | self-hosted SearXNG | secondary, see [[own-searxng-for-agents]] |
| Browser with a logged-in profile | chrome-devtools-mcp | attaches to a running Chrome |
| Throwaway browser automation | Playwright | fresh profile |
| Reusable web scripts | Webwright | code as the deliverable, see [[webwright-code-as-action]] |
| Free GPU | Kaggle (2x T4) | `solo:rent-compute` |
| Many CPU cores by the hour | Vast.ai | `solo:rent-compute`, box destroyed after |
| Hosting and infra | Cloudflare via wrangler | see [[infra-two-tools]] |
| Product analytics | superduper-analytics (self-hosted) | PostHog dropped |

## Who does the work

The rule of record is my global `CLAUDE.md`; this is the short form.

| Who | When | What it costs |
|---|---|---|
| Main session | quick edits, orchestration, judgment | its own context and quota |
| Subagent | a side task of more than a few tool calls; brief it with constraints and a definition of done ([[lead-model-delegation-economics]]) | a fresh context that rereads files; same quota |
| Orca worktree | a second long session in a checkout that already has one | a whole second session on the same quota, merged back at the end |
| [[project-swarm\|swarm]] task | a batch of independent tasks a test can check, or on request | same quota plus start-up and a gate run; list price $0.19 for one function, $3.76 for a 731-line feature (Nov 2026) |
| Another model, `swarm ask` | GPT-6.3 Astra (`--model astra`, run in the background) for whole tasks, video and image work, and second opinions on hard ones; `swarm second-opinion` for a diff | another provider's quota and it sees what you send; the lead writes the brief and checks the result; read-only unless `--write` |

## Browser tools

`chrome-devtools-mcp` with `--autoConnect` attaches to a running Chrome, so an agent there can use
whatever that profile is logged into ([[agent-sandboxing]]). Playwright is for a fresh throwaway
profile, Webwright when the script is the deliverable. One profile takes one Chrome process: a
second Chrome on the same user-data-dir corrupts it. The earlier rig (a dedicated persistent Chrome
profile driven by Playwright over CDP) is gone.

## Replaced

| Date | Was | Now | Why |
|---|---|---|---|
| 22.12.2026 | Codex as a second, backup runtime | GPT-6.3 Astra as the default worker for whole tasks | owner's call |
| by 24.12.2026 | persistent Chrome profile + Playwright over CDP | chrome-devtools-mcp on a running Chrome | the dedicated profile and its config no longer exist |
| 27.10.2026 | code graph in solograph (call edges, FalkorDB era) | Grep inside a repo, solograph for cross-repo | agents asked it nothing structural in four months; Grep matched it on accuracy |
| 26.10.2026 | vector search in solograph | BM25 (FTS5) with RU/EN aliases | slow, stale, ranked junk first |
| 23.11.2026 | SearXNG as primary search | built-in WebSearch | owner's call; SearXNG kept for engine-specific queries |

## How this page is kept

- A tool goes in after it did real work here; a launch post goes to a candidate line at most.
- `expires` is the review date: reviewing moves `updated` and `expires` 3 months forward.

Related: [[agent-harness]], [[tools-and-infrastructure]]
