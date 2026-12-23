---
type: hub
description: "Building products where user data stays on-device. Offline-first, local processing, minimal cloud dependency."
title: "Privacy-First Architecture"
created: 2026-04-07
updated: 2026-12-17
tags: [hub, privacy, architecture, offline-first]
publish: true
index_line: "Privacy-first architecture: MLX, on-device, E2EE"
cover: https://rustman.org/covers/privacy-first.webp
---

# Privacy-First Architecture

Building products where user data stays on-device. Offline-first, local processing, minimal cloud dependency.

## Pages

- [[privacy-as-architecture]] — Privacy as architectural decision, not a feature (from manifesto)
- [the manifesto](/wiki/manifest/) — Core values: privacy is architecture = principle #2
- [[openai-privacy-filter]] — On-device PII redaction model (OpenAI, 1.5B MoE, Apache-2.0) — the strip-before-send primitive

## Core Concepts

- MLX on-device inference (Apple Silicon)
- Supabase Auth + row-level security
- Self-hosted cookieless analytics ([superduper-analytics](https://github.com/fortunto2/superduper-analytics)): no cookie, web id rotates daily, no banner
- Lexical search by default (solograph is BM25, no embeddings since Oct 2026); embeddings only in experiments (multilingual-e5-small)
- Privacy-first as competitive moat

## Open Questions

- How to sync without exposing data? (CRDTs vs E2EE) When is cloud processing acceptable?
- Legal requirements across jurisdictions (GDPR, CCPA, etc.)

## Key Sources

- `1-methodology/posthog-analytics.md` — PostHog EU setup (deprecated, history; replaced by superduper-analytics)
- `1-methodology/infra-prd.md` — infrastructure plan (superseded: Cloudflare via wrangler in practice)
- `0-principles/manifest.md` — Privacy-first principle
