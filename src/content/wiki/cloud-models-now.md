---
type: catalog
title: "Hosted models I use now: one current pick per job"
description: "Which API and subscription models do which job in my agent work today, rewritten in place when a pick changes; dated comparisons link here when they expire."
created: 2026-12-06
updated: 2026-12-24
expires: 2027-03-06
tags: [llm, models, agents, cost, catalog]
course_module: 1
course_order: 8
publish: true
index_line: "LIVING page, rewritten in place (review by expires): the only hosted pick list. GPT-6.3 Astra (swarm ask --model astra, ChatGPT subscription via Codex) is the default for second opinion, research, hard tasks, video and image work since 22.12.2026; replaces GPT-5.5 and the dated Codex list. Claude: newest Opus (`model: opus`) at medium since 23.12.2026, subagents Sonnet 5.6, haiku slot Haiku 5.5, Fable 5.2 rationed; Gemini via agy CLI, little used; live-call voice Cartesia Sonic 3.6 while the grant lasts, local VoxCPM2 offline or private"
cover: https://rustman.org/covers/cloud-models-now.webp
---

# Hosted models I use now

One pick per job for models that run on someone else's servers. Rewritten in place: a
replaced pick moves to "Replaced" with the date and the reason. Local models are on
[[local-models-now]]; free tiers and startup credits on
[[llm-providers-credits]]; token prices on the vendors' pricing pages (linked at the end of that page).

## Current picks

| Job | Model | How it is reached | Notes |
|---|---|---|---|
| Daily sessions, orchestration | Claude Opus (alias `opus`, now 5.6) | Claude Code, `model: opus` | effort `medium`; `xhigh` only for heavy research (Rustam, 23.12.2026). On 24.12 `settings.json` still held `xhigh` for Opus 5.6 ([[claude-5-5-effort-and-cost]]) |
| Long or hard work, review | Claude Opus 5.6 | `model: opus` | same price as 5.5 |
| Subagents | Claude Sonnet 5.6 | `CLAUDE_CODE_SUBAGENT_MODEL` | effort `medium` |
| Lookups: search, logs, summaries | Claude Haiku 5.5 | the `haiku` slot | replaced the Sonnet override, on trial |
| Hardest problems | Claude Fable 5.2 | Claude Code `/model`, or `swarm ask --model fable` | rationed: only on a Claude subscription under 60% of its week, otherwise only on Rustam's word |
| Second opinion, research, hard tasks | GPT-6.3 Astra | `swarm ask --model astra` (ChatGPT subscription, Codex CLI) | the default for any task it can carry whole, since 22.12.2026; run in the background |
| Video and image work: cuts, frame review, montage | GPT-6.3 Astra | `swarm ask --model astra --write` | Astra works, Claude writes the brief and checks the result |
| Gemini models | Gemini via `agy` CLI | browser OAuth, headless `-p` | little quota, asked for by name only; see [[llm-providers-credits]] |
| Voice out in a live call | Cartesia Sonic 3.6 while the grant lasts (decided 18 Nov) | API; in a call only text leaves the Mac | local VoxCPM2 offline and for replies that should not reach a third party, see [[local-models-now]] |

Music, voice and speech-to-text choices live on [[music-ai]]. Prompt guides for video
generators: [Seedance AI: From 1.0 to 2.6, Prompts and Pricing (2026)](https://superduperai.co/blog/seedance-ai), [Veo 3 Prompts: How to Use Veo 3 and 3.1 (2026 Guide)](https://superduperai.co/blog/veo3); no standing pick for video or image generation is
recorded here.

For Codex outside swarm, the model list is `~/.codex/models_cache.json`, which the CLI
refreshes. Pass the model and a test that proves the task done:
`codex exec -m gpt-6.3-astra -c model_reasoning_effort=high --sandbox workspace-write "<brief>"`.

## How to split work between models

The measured rules are on [[lead-model-delegation-economics]] (a strong lead that hands off
early beats a strong model doing everything) and [[cheap-model-delegation-boundary]]
(a cheap model can summarise reads, not edit or reason). Those pages are dated: the
model names in them age, the shape of the rule lasts longer.

## Replaced

| Date | Was | Now | Why |
|---|---|---|---|
| 23.12.2026 | Sonnet 5.6 as the daily default | the `opus` alias (newest Opus) at `medium` | Rustam's decision |
| 22.12.2026 | GPT-5.5 through the Codex OAuth proxy ([[codex-oauth-proxy]]) | GPT-6.3 Astra | newer model, in Codex and swarm |
| 22.12.2026 | Claude Opus 5.5 lead, Sonnet 5.5 subagents | Opus / Sonnet 5.6 | released 21.12, same list price; effort lowered from `high` to `medium`, the vendor default |
| 18.06.2026 | Gemini CLI on a personal account | `agy` | Google stopped serving personal accounts in Gemini CLI |

## Candidates

Reported by Rinat Abdullin's agentic benchmark (BitGN trajectories, t.me/llm_under_hood, Jul-Dec 2026); not tried here.

| Seen | Model | Why it may matter | Source |
|---|---|---|---|
| 29.09.2026 | GPT-6.1 Sol (low reasoning) | Same quality as 6.0 high, cheaper; low reasoning scored best with SGR. In the Codex list; Astra is our pick | post 951 |
| 20.07.2026 | Kimi K3 (open weights, 2.8T) | First open model at the top: ~GPT-5.5 Pro quality, ~15x cheaper | posts 911, 946 |
| 01.12.2026 | Amazon Ergo (open, 1.1T/55B, 1M ctx) | Second-best open model on agent tasks, $1/$3 per 1M on OpenRouter, ZDR | post 1005 |
| 23.07.2026 | gpt-oss-120b / gemma-4-31b on Cerebras | Speed frontier for near-realtime agents; Cerebras quantizes, behaviour differs a little | posts 912, 914 |
| 29.09.2026 | Claude Sonnet/Opus 5.5 | Most fatal refusals in his set (Opus 5.5 26th); worth an eval before Claude goes into a product loop | posts 946, 951 |

## How this page is kept

- A pick changes only after the new model did real work here; a launch post is a candidate.
- `expires` is the review date: reviewing moves `updated` and `expires` 3 months forward.
- Dated comparisons carry their own `expires` and `superseded_by: cloud-models-now`.

Related: [[agent-stack-now]], [[agent-harness]]
