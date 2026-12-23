---
type: concept
description: "Key distinction from the manifesto: privacy is not a settings checkbox but an architectural decision made before the first line of code."
title: "Privacy is architecture, not a feature"
created: 2026-02-11
updated: 2026-12-11
tags: [privacy, architecture, manifesto, on-device]
course_module: 5
course_order: 5
publish: true
source_path: "0-principles/manifest.md"
index_line: "Privacy as architecture, not a feature. On-device, no accounts, zero data = zero risk"
cover: https://rustman.org/covers/privacy-as-architecture.webp
---

Key distinction from the manifesto: privacy is not a settings checkbox but an **architectural decision** made before the first line of code.

In practice: on-device processing, local storage, no accounts when possible. "If we can't see your data, we can't leak it, sell it, or be forced to hand it over."

It is also a **competitive advantage**, and for a solo founder with no compliance team the cheapest one: data that is not on the server needs no protecting.

Implementation (Dec 2026): models that run on the device (current picks: [[local-models-now]]), local search over your own data without sending it anywhere (SQLite FTS5, no cloud embeddings), Supabase Auth + RLS where a server is unavoidable, and [superduper-analytics](https://github.com/fortunto2/superduper-analytics) (self-hosted, cookieless, no consent banner).

- [the manifesto](/wiki/manifest/) — origin: manifesto principle #2
- [[privacy-first]] — hub page for privacy-first architecture
- [[antifragile-life-design]] — privacy = antifragility: less data = smaller attack surface
- [[bonsai-ternary-llm]] — concrete path to privacy-architecture for web AI: 500M LLM runs in browser via WebGPU, data never leaves the tab
- [[openai-privacy-filter]] — the "strip PII before sending to LLM provider" primitive: OpenAI's 1.5B PII detection model (Apache-2.0), runs on laptop. Makes the strip-before-send pattern cheap
