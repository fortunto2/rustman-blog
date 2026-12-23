---
type: summary
description: "Unified on-device AI layer for all iOS products (KissMyTask, FaceAlarm, VoiceJournal, QuestSchool). Zero API cost, privacy by architecture, SGR natively via ..."
title: "Apple Foundation Models — zero-cost on-device AI for iOS portfolio"
created: 2026-04-07
tags: [apple, foundation-models, ios, on-device, sgr, swift, privacy, mlx]
publish: true
source_path: "1-methodology/apple-foundation-models.md"
index_line: "Apple Foundation Models: zero-cost on-device AI, @Generable = native SGR. iOS/macOS 27 ships a new model (retest prompts): 8,192-token window and 24 languages, Turkish yes, Russian no (probe, macOS 27.2.1, 24.12.2026); image input; Private Cloud Compute needs Small Business Program, under 2M downloads and an entitlement, daily limits"
cover: https://rustman.org/covers/apple-on-device-ai.webp
updated: 2026-12-24
---

## Key Takeaways

Unified on-device AI layer for all iOS products (KissMyTask, FaceAlarm, VoiceJournal, QuestSchool). Zero API cost, privacy by architecture, SGR natively via @Generable.

**Core capabilities:** structured generation (@Generable + @Guide = constrained decoding), tool calling (model invokes local functions: CoreData, HealthKit, Calendar), streaming for responsive UI, graceful degradation for non-Apple Intelligence devices.

**Why it matters for solo founder:** freemium model breaks when each AI call costs money. On-device AI = AI features are free (no server cost) → better conversion. No API keys, no cloud dependency, complete privacy.

**SGR native in Swift:** Apple @Generable annotation = Schema-Guided Reasoning out of the box. Define typed output, model produces exactly that structure. Same philosophy as Pydantic/Zod but at the framework level.

**Reusable module:** one Swift Package across all products. Each product plugs in only needed capabilities. Shared inference pipeline, shared schemas, product-specific prompts.

## What changed with iOS 27 and macOS 27

- **A new on-device model.** Apple says to test prompts again. Anything measured on macOS 26,
  including [[apple-on-device-agent-sgr]], is a result about the older model.
- **Window and languages.** A probe on macOS 27.2.1 (24 Dec 2026) reports `contextSize` 8,192
  (the earlier figure was 4,096) and 24 languages, Turkish included, Russian not.
- **Images in the prompt**, with Vision's OCR and barcode tools
  ([Apple, June 2026](https://developer.apple.com/documentation/updates/foundationmodels)).
- **Private Cloud Compute**: a server model behind the same session API, with a larger window
  and no API bill, under daily limits. It needs the App Store Small Business Program, fewer
  than 2 million first-time downloads and a managed entitlement
  ([Apple](https://developer.apple.com/private-cloud-compute/), read 24 Dec 2026). Data then
  leaves the device.

## Connections

- [[privacy-as-architecture]] — on-device AI is the ultimate privacy-first architecture: data never leaves the device
- [[schema-guided-reasoning]] — Apple @Generable = native SGR implementation for iOS
- [[antifragile-life-design]] — zero API cost = each product experiment has even lower downside in the barbell
- [[one-pain-one-feature-launch]] — on-device AI removes the cost barrier to adding AI features in MVPs
- [[bonsai-ternary-llm]] — browser-side equivalent: ternary 500M LLM via WebGPU. Same privacy ceiling as Apple FM, but for web apps
