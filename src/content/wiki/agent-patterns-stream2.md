---
type: concept
title: "Agent patterns from practice — skills vs MCPs, dream mode, self-evolution, teaching→skill"
description: "Four patterns from a community stream: how skills and MCP tools load into context (corrected December 2026), autonomous memory consolidation, fixed and mutable partitions for self-evolution, and turning a teaching session into a skill."
created: 2026-04-09
updated: 2026-12-24
tags: [agents, skills, memory, context-engineering, methodology]
publish: true
source_url: "https://youtu.be/nUT1YRvjG98"
index_line: "Skills vs MCP context cost, CORRECTED 24.12.2026 (MCP tools deferred by default via tool search; skill descriptions cost context under a 1% budget and get dropped on overflow), dream mode (autonomous memory GC), self-evolution fixed/mutable split, teaching→skill extraction"
cover: https://rustman.org/covers/agent-patterns-stream2.webp
---

# Agent Patterns from Practice

4 actionable patterns from [community stream #2](https://youtu.be/nUT1YRvjG98) (NeuraLab, 2.5h, Apr 2026). Only ideas we didn't already have in the wiki.

---

## 1. Skills and MCP Tools Both Load Lazily

**The stream's claim (April 2026):** skills load only a short description, MCP servers load every tool description upfront, so prefer skills. **That no longer holds in Claude Code** (docs read 24 Dec 2026):

- **MCP:** [tool search](https://code.claude.com/docs/en/mcp#scale-with-mcp-tool-search) is on by default. Only tool names and server instructions load at session start. Exceptions include older models, Microsoft Foundry deployments on Azure and `ENABLE_TOOL_SEARCH=false`.
- **Skills:** every skill name is listed, and [descriptions cost context on each turn](https://code.claude.com/docs/en/skills#skill-descriptions-are-cut-short) under a budget of 1% of the context window (each capped at 1,536 characters). On overflow the least-used skills lose their descriptions, so the model may not find them. The body loads only when the skill is invoked.

**Implication for us:** context bloat is no reason to pick a skill over an MCP tool. A large skill set such as [[project-solo-factory|solo-factory]] (76 skills) pays in discoverability: check `/doctor` for dropped descriptions.

**Rule of thumb:** a procedure → skill. Live data or an action → MCP tool or CLI.

## 2. Dream Mode: Autonomous Memory Consolidation

**The pattern:** an agent periodically reviews its own memories — merging related entries, garbage-collecting stale ones, updating confidence scores — without human intervention. Like a sleep cycle.

We now run this as a nightly Dream pass, with a full memory check on Sundays; how it works is in [[agent-practices-now]].

**Connection to our stack:** [[agent-memory-architecture]] describes the Retain→Recall→Reflect loop. Dream mode is **Reflect running autonomously on a schedule** — not triggered by a query, but by time. Could be an end-of-day agent (Hashimoto step 3 from [[harness-engineering-summary|harness engineering]]).

## 3. Self-Evolution: Fixed/Mutable Partition

**The pattern:** for self-improving agent systems, explicitly split into:
- **Fixed** — pipeline structure, skeleton, evaluation criteria
- **Mutable** — prompts, schemas, tool configs

Three rules:
1. Agent may only change designated mutable parts per cycle
2. **One change per iteration** — otherwise you can't attribute score changes
3. Dump all intermediate states as text files (not dashboards) so the agent can grep them

Reference: Karpathy's autoresearch project uses this exact pattern.

**Connection to our stack:** [[agent-mistake-fix-harness|harness ratcheting]] is already half of this — we fix the harness after mistakes. The explicit boundary now exists in our scheduled runs: the evaluator, budget cap and past ledger lines are never edited by the loop ([[agent-practices-now]]). Which tools run it: [[agent-stack-now]].

## 4. Interactive Teaching → Skill Extraction

**The protocol:**
1. Open frontier model (Opus, GPT-5) in coding agent
2. Teach your task interactively — 40 min session
3. Let it fail, guide corrections, until it succeeds
4. Say: "now write a skill for this"
5. Agent packages session learnings into SKILL.md + scripts in references/

**Why this matters:** non-technical domain experts can create skills without knowing SKILL.md format. The frontier model acts as both student and skill-compiler.

**Connection to our stack:** our [[project-solo-factory|solo-factory]] `/skill-audit` validates the output. The teaching→extraction→audit pipeline: teach → extract → audit → ship.

---

*Source: [Community Stream #2](https://youtu.be/nUT1YRvjG98) — NeuraLab, neuraldeep, nobilix, superbereza, ai_grably, aostrikov. Apr 2026.*
