---
type: concept
title: "Rent the harness, own the memory: Rinat Abdullin's setup against mine, measured"
description: "Six months of Rinat Abdullin's channel (Jun-Dec 2026) read against a month of my own agent sessions: what he does, what I already have, what the numbers say about my harness, and what changed the same day."
created: 2026-12-09
updated: 2026-12-24
tags: [harness, agents, progressive-disclosure, executable-specs, context-engineering, company-brain]
course_module: 2
course_order: 1
publish: true
learned_from: "t.me/llm_under_hood posts 857-1011 (142 posts, 2026-06-01..12-08); session review of 3325 transcripts, 9 Nov-9 Dec 2026 (harness/metrics)"
cover_number: "82k"
cover_label: "tokens loaded before the first answer"
index_line: "Rinat Abdullin (llm_under_hood) vs my harness, Dec 2026. His rule: rent the core (Codex/Claude), own memory+tools; tree docs not skills; executable BDD specs (Given events/When command/Then events, 1k-7k specs/s); piecemeal growth; minimal reviewable slice; compaction dots (reset after many); preamble ~20k in Codex; CVE watcher agents (Mycroft/Sherlock) vs software registry; capture immutable, distill points at capture. Mine measured 9 Nov-9 Dec (3325 transcripts, 286 interactive): preamble median 82k (solopreneur 86k); 63% of human sessions compact (33% first published, headless runs mixed in), corrections did NOT rise after compaction (8.3→6.1→6.7→4.7 per 100); corrections 7.2→6.3 per 100 msgs (regex ~45% precise), top theme scope creep; 18/74 solo skills used; 5 MCP servers 0 calls; Stop gate 68% UNKNOWN on json/md, never blocks; brain_start 3%, capture 49%. Done 09.12: data files parsed by syntax sensor, solopreneur CLAUDE.md 26.5→15.5 KB, compaction counter (advice at 5th), piecemeal line in CLAUDE.md, model candidates; open: harness-refactor#14-20, security-hardening#9"
cover: https://rustman.org/covers/rent-the-harness-own-the-memory.webp
---

# Rent the harness, own the memory

Rinat Abdullin runs BitGN, the agent benchmark platform, and writes the channel
[@llm_under_hood](https://t.me/llm_under_hood). His Schema-Guided Reasoning is already in this
wiki ([[schema-guided-reasoning]]). I read six months of his posts in one sitting and then measured
my own sessions against them, because the comparison is only useful with my numbers next to his
claims.

## The short version

- **His stance:** harnesses and models improve every month on their own, so he builds none. What he
  builds is the layer that stays: memory and tools that any harness can plug into. "Rent the core, own
  the context." Mine is the same bet: [[company-brain]], [[project-solograph]], the registry.
- **Where he is ahead:** executable specs as the agent's harness, a lean context (he complains about
  20k tokens before the first message), and small reviewable slices instead of big agent features.
- **What my numbers say:** every session starts with **82k tokens** already loaded. The top human
  correction is scope creep ("why did you add X"). Compaction did **not** make things worse here,
  which contradicts one of his claims.
- **Changed today:** the Stop gate now parses data files, the solopreneur CLAUDE.md lost 41%, and the
  hook counts compactions. The rest is in the registry with dates.

## His setup in one picture

```mermaid
flowchart TB
  subgraph Rent["Rented, swapped as they improve"]
    C1[Codex / GPT-6]
    C2[Claude]
    C3[ChatGPT, dot, any chat]
  end
  L["One MCP, two tools:<br/>start (SDK disclosed) · run (Python in a server sandbox)"]
  subgraph Own["Owned"]
    B["Company Brain: versioned docs,<br/>capture (immutable) → distill"]
    T["tools: message, tickets, slides,<br/>benchmark runs"]
    CC["control center repo:<br/>AGENTS.md, docs tree, NixOS"]
    S["executable BDD specs"]
  end
  Rent --> L --> Own
  Own --> A["named agents: Mark (chief of staff),<br/>Holmes brothers (security), Huginn (news), Bunter (butler)"]
```

## His practices next to mine

| Practice | Rinat | Mine before today | Status |
|---|---|---|---|
| Memory any harness can use | Company Brain, one MCP, `start` + `run` | solograph MCP, wiki, registry, 3-inbox `capture` | same idea, see [[company-brain]] |
| Progressive disclosure | `tree docs` in AGENTS.md, no skills | 74 solo skills + hooks + CLAUDE.md chain | he measured docs beat skills, see [[skills-vs-doc-tree]]; 18 of my 74 skills were used in 30 days |
| Executable specs | Given = past events, When = command, Then = events; thousands per second; agent writes specs, then code | tests at agreed seams, mutation score | **missing**; pilot filed (harness-refactor#14) |
| Piecemeal growth | "Add abstractions, concurrency and configuration only when a present requirement needs them" | "Simplify before adding" | line added to CLAUDE.md today |
| Reviewable slice | the agent spends 95% of tokens finding the next small step he will approve | sessions with edits and no commit: 28% in Nov, 6% in Dec | improving on its own |
| Context fill | a dot at 34% context and one per compaction; reset when they pile up | nothing | counter added; advice only at the 5th, see below |
| Preamble cost | ~20k tokens in Codex before the first message, "scary" | **82k median** | cut started today |
| Security agents | Mycroft reads CVE news against an installed-software registry, Sherlock keeps the system map; calibrated by rolling the map back before a known fix | `security-posture` check on the Mac only | filed (security-hardening#9) |
| Memory without loss | raw facts immutable in capture, compressed notes in distill point at them; event log as memory | `capture` is append-only; pages carry `learned_from` | close enough at my scale |
| Butler | Bunter: one queue of what needs him, sorted by the calendar, incl. agents waiting on him | standup, digest "Needs you", inbox-sweep: three places | open |
| Models | GPT-6.1 Sol (low) best with SGR; Claude 5.5 leads in refusals on his benchmark | Opus 5.5 lead, GPT-5.5 second opinion | candidates in [[cloud-models-now]] |

## What my sessions say (9 Nov-9 Dec 2026)

Claude Code keeps transcripts for 30 days, so only this month is measurable: 3325 transcripts, 91% of
them headless jobs, 286 interactive sessions. Scripts: `harness/metrics/`.

| Measure | Value | Reads as |
|---|---|---|
| Tokens before the first answer, interactive median | 82k (solopreneur 86k, others 65-68k) | four times his complaint |
| Same, headless solopreneur jobs | 71.5k → 86.5k in a month | scheduled jobs carry the full interactive harness |
| Human sessions that compact | 63%, auto at ~367k. Corrected on 24 Dec 2026: this row first said 33%, because sessions opened by headless jobs were counted in | routine |
| Corrections per 100 human messages, by segment after compaction | 8.3 → 6.1 → 6.7 → 4.7 | **no rise**: his claim does not hold here |
| Corrections per 100 human messages | 7.2 (Nov) → 6.3 (Dec) | regex ~45% precise, so flat to slightly down |
| Top correction theme | "why X", "not needed": extra tools, bots, deliverables | scope creep, the piecemeal problem |
| Solo skills invoked | 18 of 74 | most of the listing is dead weight |
| User MCP servers with zero calls | 5 (instrument, reaper, d2, microsoft-learn, metapilot-native) | reaper alone lists ~130 deferred tool names |
| Stop gate output that was UNKNOWN | 286 of 420, mostly .json/.md | noise, fixed for data files today |
| `brain_start` / `capture` use | 3% / 49% of interactive sessions | the map arrives by hook anyway |

```mermaid
pie title Where the 82k preamble goes (solopreneur, estimated)
  "CLAUDE.md chain (before today)" : 16
  "System prompt, tool schemas, skill listing, deferred names" : 66
```

## Changed the same day

1. **Syntax sensor parses data files** (`.json`, `.jsonl`, `.toml`, `.yaml` when PyYAML is there):
   the largest class of Stop-gate noise becomes a real check. A broken `.json` now fails.
2. **solopreneur CLAUDE.md 26.5 KB → 15.5 KB**: search, MCP registration and Webwright moved to
   `docs/search-and-mcp.md`, a six-line pointer stays. It mostly repeated the solograph server's own
   instructions.
3. **Compaction counter** in the harness-core hook: SessionStart with `source: compact` prints the
   count. Advice to start fresh waits for the 5th, because the data above does not support an
   earlier reset.
4. **Piecemeal growth** joined "Simplify before adding" in CLAUDE.md, as one line, not a new rule.
5. Model candidates from his benchmark went into [[cloud-models-now]].

## Where this goes

```mermaid
flowchart LR
  A["now: 82k preamble,<br/>74 skills, 3 status places"] --> B["Jan: preamble <70k,<br/>unused skills shelved,<br/>lean config for jobs"]
  B --> C["specs pilot in harness-core,<br/>CVE watcher,<br/>one 'needs you' queue"]
  C --> D["memory reachable from any core:<br/>remote solograph entry"]
```

The metric that decides whether any of this helped is the one CLAUDE.md already names: how often I
had to correct or simplify. It is 6.3 per 100 messages now, measured with a noisy regex; next
reading 9 January 2027.

## Rule

Rent the agent core, own the memory and the tools, and keep the context the core loads small enough to
measure. A new harness piece names what it replaces and the number it should move.

## Exceptions

- Compaction resets: his evidence is from long Codex sessions with heavy reasoning. Here the
  correction rate fell after compactions, so a reset is advice for orchestrator sessions only.
- Skills are not useless here: procedures with scripts stay skills ([[skills-vs-doc-tree]]); the cut
  is for skills nobody invokes.

## Learned from

- t.me/llm_under_hood posts 876 (BDD), 927 (reviewable slice), 969 (piecemeal growth), 985 (rent
  the harness), 988 (preamble), 999 and 1001 (security agents, butler), 1004 (compaction dots),
  1011 (event log memory).
- Session review, 9 Nov-9 Dec 2026, scripts in `harness/metrics/`.

## Connections

[[company-brain]] · [[skills-vs-doc-tree]] · [[schema-guided-reasoning]] · [[agent-harness]] ·
[[self-improving-harness]] · [[cloud-models-now]]
