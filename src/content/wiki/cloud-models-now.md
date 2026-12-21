---
type: catalog
title: "Hosted models I use now: one current pick per job"
description: "Which API and subscription models do which job in my agent work today, rewritten in place when a pick changes; dated comparisons link here when they expire."
created: 2026-12-06
updated: 2026-12-22
expires: 2027-03-06
tags: [llm, models, agents, cost, catalog]
course_module: 1
course_order: 8
publish: true
index_line: "LIVING page, rewritten in place (review by expires): hosted model per job. Sessions default to Claude Sonnet 5.6 at medium effort, Opus 5.6 for long hard work; subagents Sonnet 5.6, haiku slot Haiku 5.5; Fable 5.2 for the hardest work, paused for cost since 02.12.2026; GPT-5.5 via ChatGPT subscription (Codex OAuth proxy); Gemini via agy CLI; voice out Cartesia sonic-3.6 optional. Prices and free tiers: llm-providers-credits"
cover: https://rustman.org/covers/cloud-models-now.webp
---

# Hosted models I use now

One pick per job for models that run on someone else's servers. Rewritten in place: a
replaced pick moves to "Replaced" with the date and the reason. Local models are on
[[local-models-now]]; prices, free tiers and credits on [[llm-providers-credits]].

## Current picks

| Job | Model | How it is reached | Notes |
|---|---|---|---|
| Daily sessions, orchestration | Claude Sonnet 5.6 | Claude Code, `model: sonnet`, effort `medium` | the default since 22.12.2026 |
| Long or hard work, review | Claude Opus 5.6 | `model: opus`, effort `medium` | same price as 5.5 |
| Subagents | Claude Sonnet 5.6 | `CLAUDE_CODE_SUBAGENT_MODEL` | |
| Lookups: search, logs, summaries | Claude Haiku 5.5 | the `haiku` slot | replaced the Sonnet override, on trial |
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
| 22.12.2026 | Claude Opus 5.5 lead, Sonnet 5.5 subagents | Opus / Sonnet 5.6 | released 21.12, same list price; effort lowered from `high` to `medium`, the vendor default |
| 18.06.2026 | Gemini CLI on a personal account | `agy` | Google stopped serving personal accounts in Gemini CLI |

## Candidates

Reported by Rinat Abdullin's agentic benchmark (BitGN trajectories, t.me/llm_under_hood, Jul-Dec 2026); not tried here.

| Seen | Model | Why it may matter | Source |
|---|---|---|---|
| 29.09.2026 | GPT-6.1 Sol (low reasoning) | Same quality as 6.0 high, cheaper; low reasoning scored best with SGR. Our second opinion is still GPT-5.5 | post 951 |
| 20.07.2026 | Kimi K3 (open weights, 2.8T) | First open model at the top: ~GPT-5.5 Pro quality, ~15x cheaper | posts 911, 946 |
| 01.12.2026 | Amazon Ergo (open, 1.1T/55B, 1M ctx) | Second-best open model on agent tasks, $1/$3 per 1M on OpenRouter, ZDR | post 1005 |
| 23.07.2026 | gpt-oss-120b / gemma-4-31b on Cerebras | Speed frontier for near-realtime agents; Cerebras quantizes, behaviour differs a little | posts 912, 914 |
| 29.09.2026 | Claude Sonnet/Opus 5.5 | Most fatal refusals in his set (Opus 5.5 26th); worth an eval before Claude goes into a product loop | posts 946, 951 |

## How this page is kept

- A pick changes only after the new model did real work here; a launch post is a candidate.
- `expires` is the review date: reviewing moves `updated` and `expires` 3 months forward.
- Dated comparisons carry their own `expires` and `superseded_by: cloud-models-now`.

Related: [[agent-stack-now]], [[agent-harness]]
