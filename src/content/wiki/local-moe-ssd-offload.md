---
type: concept
title: "Big MoE models on a normal Mac: SSD offload engines (Magnitude, Strata) and Qwen4 35B A3B"
description: "Engines that keep a mixture-of-experts model across GPU memory, RAM and SSD: what the published numbers say, what the news posts got wrong, and what fits a 32 GB or 64 GB Mac."
created: 2026-12-06
updated: 2026-12-24
tags: [local-llm, moe, mac, on-device, qwen, inference]
expires: 2027-06-06
superseded_by: local-models-now
publish: true
index_line: "SSD-offload MoE engines Dec 2026: Magnitude (Apache-2.0, 10k stars) Qwen4 35B A3B NVFP4 44 GB: M5 Pro 48 GB 75 tok/s decode, M2 Pro 32 GB 36; Strata (Qwen3.8 Flash Next 125B) tool calls break below Q4; Atomic Chat 'uncensored' Qwen4: refusals 19→3 of 20 (not 0%), top-1 -2..3 pts (not 99.7%), 16 GB Mac can't run it"
learned_from: "2026-12-06 session; magnitude.dev/benchmarks (v0.3.16, 03.12.2026); atomic.chat guide; 3-inbox Strata notes 19.11.2026"
cover: https://rustman.org/covers/local-moe-ssd-offload.webp
---

# Big MoE models on a normal Mac: SSD offload engines

## Definition

A mixture-of-experts (MoE) model activates a few percent of its weights per token. An
offload engine keeps the shared layers and the hottest experts in GPU memory, the next
tier in RAM, the rest on the SSD, and prefetches the experts the next token will need.
So a model bigger than the machine's memory still runs, at a speed set by how much of
it stays resident and how fast the SSD reads.

```mermaid
flowchart LR
  SSD[NVMe SSD: cold experts] -->|prefetch| RAM[RAM: warm experts]
  RAM -->|prefetch| GPU[GPU / unified memory: shared layers + hot experts]
  GPU --> T[next token]
```

## The engines (December 2026)

| | Magnitude | Strata |
|---|---|---|
| Repo | github.com/magnitudedev/magnitude | github.com/Niko1221/Strata |
| License, stars | Apache-2.0, ~10.4k | MIT, ~45.6k (Nov) |
| Base | own kernels, any GGUF of a supported family | llama.cpp / ggml, own Metal engine |
| Install | desktop app (Mac, Win, Linux) or `curl … install.sh` | .dmg, `strata launch` |
| API | OpenAI-compatible, one-click hookup to Codex, OpenCode, Claude Code, Pi | OpenAI + Anthropic on 127.0.0.1:8080 |
| Extra | speculative drafter per model, kernels auto-tuned per chip, read-only SSD streaming | n-gram table (28.8 GB) can sit on SSD |

## Numbers (vendor, Magnitude v0.3.16, 64k context, tok/s)

Qwen4 35B A3B, NVFP4, 44 GB on disk:

| Machine | Prefill | Decode |
|---|---|---|
| Mac mini M5 Pro 48 GB | 1,938 | 75 |
| Mac mini M4 Pro 48 GB | 986 | 62 |
| Mac mini M2 Pro 32 GB | 531 | 36 |
| RTX 3090 24 GB | 3,578 | 88 |
| RTX 5090 32 GB | 14,338 | 241 |

Bigger models on a 48 GB M5 Pro: Qwen 3.8 Flash Next Q2_0 (66 GB) 56 decode,
DeepSeek V4.1 Flash IQ2_XXS (249 GB) 15 decode. The news claim "GTX 1650 4 GB, 11 tok/s"
is not on the benchmark page.

## Rule

- **On a 32 GB Mac a 35B A3B model is usable** (36 tok/s on an M2 Pro, so more on an M5),
  but it needs ~44 GB of free disk plus headroom, and the laptop must be idle: a heavy
  model already froze an M5 32 GB once.
- **A 125B-class model on 64 GB is a reader, not an agent.** Strata's Qwen3.8 Flash Next
  fits a 64 GB Mac only at IQ3, and below Q4 its tool calls fail (30-50% usable turns
  with 39 tools; llama.cpp with a grammar parsed 8/8 on the same weights). Q5 is the
  shown floor for agent work.
- **Read the benchmark page, not the post.** Both news posts below inflated their numbers.

## "Uncensored Qwen4": what the post claimed vs the source

Atomic Chat published an abliterated Qwen4-35B-A3B (refusal direction removed from the
weights) the day Qwen released the model, 04.12.2026, Apache-2.0, GGUF only.

| Post | Atomic Chat's own card |
|---|---|
| refusals 0% | 19 → 3 of 20 harmful prompts (AD-Q4_K_M, thinking off); 0-5 of 20 across files |
| 99.7% of quality kept | top-1 match drops 2-3 points from IQ4_XS up (90.5% vs 92.6% unedited Q4_K_M); third party: GPQA subset 59 → 50 |
| runs on 16 GB RAM | a 16 GB **GPU** with AD-IQ2_XS (top-1 79.6%), or CPU Linux; a 16 GB Mac cannot run any file |
| 24 GB | the 2-bit files are 23-24 GB; a 32 GB Mac gets AD-IQ3_S (31 GB, 88% top-1, ~96K context) |

Not measured by them yet: thinking on, tool use, long context, images. For agent work the
unedited model is the safer default; the edit buys fewer refusals at a measurable cost.

## Exceptions

- Dense models gain little: every weight is used every token, so whatever sits on the SSD
  is read every token.
- Prefill on Apple Silicon is 7x (M5 Pro) to 27x (M2 Pro) slower than on an RTX 5090 in the
  table above: 100k tokens take about 1 to 3 minutes on a Mac, 7 seconds on the card.

## Learned from

- magnitude.dev/benchmarks (v0.3.16, 03.12.2026), Magnitude README
- atomic.chat guide "how to run qwen 4 35b uncensored locally"
- Strata deep dive 19.11.2026 (issues #1431, #2685, docs/MAC.md)

Related: [[on-device-ai]], [[local-voice-agent-mac]], [[llm-providers-credits]]
