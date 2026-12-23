---
type: catalog
title: "Local models I use now: one current pick per job"
description: "The models that run on my Mac or phone today, one pick per job, rewritten in place when a better one replaces it; dated benchmark notes link here when they expire."
created: 2026-12-06
updated: 2026-12-24
expires: 2027-03-06
tags: [local-llm, on-device, models, mac, catalog]
publish: true
index_line: "LIVING page, rewritten in place (review by expires): current local model per job. TTS VoxCPM2 4-bit; STT mlx-whisper large-v3, GigaAM v3 (RU), Parakeet v3; denoise DeepFilterNet 3; stems Demucs; beats: Rust DSP in the app (Beat This! Core ML is a candidate, only a benchmark reads it); tool picking Apple FM (Needle never run here); local LLM: none in daily use, candidate Qwen4 35B A3B on a 64 GB Mac mini. Laptop M5 32 GB: no model >10 GB"
cover: https://rustman.org/covers/local-models-now.webp
---

# Local models I use now

One pick per job, on the machines I have. This page is rewritten in place: when a model
is replaced, its row changes and the old one moves to "Replaced or rejected" with the date. Dated
measurements live on their own pages, which carry an `expires:` date and, once it
passes, show an "outdated" banner pointing back here.

**Machine limit:** the laptop is an M5 with 32 GB. Speech-to-speech models over 10 GB froze
it, so nothing bigger runs there while I work. Big models wait for a 64 GB Mac mini or go
to Kaggle.

## Current picks

| Job | Model | Runs on | Details |
|---|---|---|---|
| Voice clone, voice-over | VoxCPM2 4-bit (mlx-audio) | Mac GPU, 5-6 GB | [[local-voice-agent-mac]] |
| Russian with stress marks | Shtorm-VoxCPM2-RU, MLX 4-bit | Mac GPU | [[local-voice-agent-mac]] |
| Transcription for editing | mlx-whisper large-v3 | Mac GPU | [[creative-video-transcribe]] |
| Live speech to text | GigaAM v3 int8 (Russian), Parakeet v3 (other languages) | Mac CPU | [[local-voice-agent-mac]] |
| Denoise | DeepFilterNet 3 | Mac | [[local-voice-agent-mac]] |
| Stems (strip music, keep voice) | Demucs | Mac (mps) | [[creative-video-sound]] |
| Beats and downbeats | DSP detector in Rust (downbeats weak: F 0.080) | iPhone, Mac | [[on-device-beat-tracking-downbeats]] |
| On-device text, structured output | Apple Foundation Models | iPhone, Mac | [[apple-on-device-ai]] |
| General local LLM | none in daily use | | candidate below |

## Candidates (not adopted yet)

| Job | Model | Why not yet | Notes |
|---|---|---|---|
| On-device image understanding (scene captions, OCR, signs) | VisionPsy2-850M (Tether QVAC, Apache 2.0, fine-tune of Qwen3.5-0.8B; GGUF to 4-bit, 490M variant) | Not run on our photos. The "beats models 5x larger" claim is an in-house eval with an LLM judge, and it ties Qwen3.5-2B (69.30 vs 69.25), losing on reasoning and perception | Vendor: iPhone 17 first token 0.22 s, 98 tok/s, ~1.2 GB RAM. huggingface.co/qvac/VisionPsy2-850M |
| Beats and downbeats | Beat This! (Core ML w8, 20 MB; downbeat F 0.857) | Converted and timed on an iPhone, but the montage does not use it yet (checked 24.12.2026) | [[on-device-beat-tracking-downbeats]] |
| Tool picking only | Needle 45M (14 MB) | Never run on my hardware; the numbers are the vendor's | [[needle-tiny-tool-model]] |
| Local LLM for agents and private reading | Qwen4 35B A3B (Magnitude or llama.cpp) | Mac mini 64 GB not bought; laptop has no room | [[local-moe-ssd-offload]] |

## Replaced or rejected

| Date | Model | Outcome | Why |
|---|---|---|---|
| 21.11.2026 | KittenTTS 2 | rejected, VoxCPM2 4-bit stays | worse clones, see [[local-voice-agent-mac]] |
| 18.11.2026 | Haru-4B, Moshi (speech to speech) | rejected on the laptop | 10+ GB, froze the M5 32 GB |

## How this page is kept

- A new model goes in only after it ran on my hardware: a news post is a candidate at most.
- Dated benchmark pages get `expires:` (about 6 months for models) and
  `superseded_by: local-models-now`. `make wiki-expired` lists what has passed;
  the weekly `wiki-expired` check reports it.
- This page has its own `expires:` 3 months out: a review date. Updating it means moving
  `updated` and `expires` forward.

Sibling living pages: [[cloud-models-now]] (hosted models), [[agent-stack-now]] (agent tools).

Related: [[on-device-ai]]
