---
type: catalog
title: "Hosted models I use now: one current pick per job"
description: "Which API and subscription models do which job in my agent work today, rewritten in place when a pick changes; dated comparisons link here when they expire."
created: 2026-12-06
updated: 2026-12-06
expires: 2027-03-06
tags: [llm, models, agents, cost, catalog]
publish: true
index_line: "LIVING page, rewritten in place (review by expires): hosted model per job. Lead agent Claude Opus 5.5; subagents and 'haiku' slot Sonnet 5.5 (env override); Fable 5.2 for the hardest work, paused for cost since 02.12.2026; GPT-5.5 via ChatGPT subscription (Codex OAuth proxy); Gemini via agy CLI; voice out Cartesia sonic-3.6 optional. Prices and free tiers: llm-providers-credits"
cover: https://rustman.org/covers/cloud-models-now.webp
---

# Hosted models I use now

One pick per job for models that run on someone else's servers. Rewritten in place: a
replaced pick moves to "Replaced" with the date and the reason. Local models are on
[[local-models-now]]; prices, free tiers and credits on [[llm-providers-credits]].

## Current picks

| Job | Model | How it is reached | Notes |
|---|---|---|---|
| Lead agent: coding, orchestration, writing | Claude Opus 5.5 | Claude Code, `model: opus` | default for every session |
| Subagents, cheap helpers | Claude Sonnet 5.5 | `CLAUDE_CODE_SUBAGENT_MODEL`; the Haiku slot is mapped to Sonnet too | Haiku-class helpers were too weak for research briefs |
| Hardest problems | Claude Fable 5.2 | Claude Code `/model` | paused since 02.12.2026 to save credits |
| Second opinion, OpenAI-only features | GPT-5.5 | ChatGPT subscription through the Codex OAuth proxy | [[codex-oauth-proxy]] |
| Gemini models, long reads | Gemini via `agy` CLI | browser OAuth, headless `-p` | Gemini CLI took personal accounts away 18.06.2026, see [[llm-providers-credits]] |
| Voice out in a live call | Cartesia sonic-3.6 (optional) | API, only text leaves the Mac | local VoxCPM2 is the default, see [[local-models-now]] |

## How to split work between models

The measured rules are on [[lead-model-delegation-economics]] (a strong lead that hands off
early beats a strong model doing everything) and [[cheap-model-delegation-boundary]]
(a cheap model can summarise reads, not edit or reason). Those pages are dated: the
model names in them age, the shape of the rule lasts longer.

## Replaced

| Date | Was | Now | Why |
|---|---|---|---|
| 18.06.2026 | Gemini CLI on a personal account | `agy` | Google stopped serving personal accounts in Gemini CLI |

## How this page is kept

- A pick changes only after the new model did real work here; a launch post is a candidate.
- `expires` is the review date: reviewing moves `updated` and `expires` 3 months forward.
- Dated comparisons carry their own `expires` and `superseded_by: cloud-models-now`.

Related: [[agent-stack-now]], [[agent-harness]]
