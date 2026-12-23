---
type: concept
description: "The economic argument for context graphs: agent decision traces are a compounding asset. Each successful action recorded in the graph improves future ones th..."
title: "Decision traces compound — each agent action improves future ones"
created: 2026-04-07
updated: 2026-12-24
tags: [context-graphs, compound-learning, flywheel, agents]
publish: true
source_path: "1-methodology/context-graphs.md"
index_line: "Agent decision traces compound: each action improves future ones via precedent retrieval"
cover: https://rustman.org/covers/decision-traces-compound.webp
---

A **context graph** records why an agent decided, not only what it did: the reasoning, the alternatives and the context at each step. An observability trace holds latency, errors and spans; it cannot answer "why". The loop is capture, retrieve, apply, and it makes decision traces a **compounding asset**: each recorded action improves later ones through precedent retrieval. The full version, with the ontology debate, is in [Context Graphs](/wiki/context-graphs/).

Five value layers:
1. **Reduced compute waste** — reuse proven decision paths instead of reasoning from scratch
2. **Accelerated onboarding** — new agents bootstrapped from accumulated knowledge
3. **Compound learning** — every action enriches the graph, making next actions better
4. **Enterprise memory** — organization retains expertise even as individual agents/sessions end
5. **Network effects** — value grows exponentially with graph enrichment

This is the same pattern as wiki compounding (Karpathy): knowledge compiled once, kept current, not re-derived every query. But applied to *agent decisions* rather than *human knowledge*.

The decay problem: decisions have a half-life. A decision made 6 months ago may no longer be valid. Without a decay mechanism, the graph fills with stale precedents that misguide new agents. Need: timestamps, confidence scores, re-evaluation triggers.

In my setup [[project-solograph]] does this without a graph: `session_search` holds past sessions, `kb_search` the written decisions, and `capture` saves a decision with its reason as one note. The graph of calls and imports was dropped in October 2026 because agents never queried it.

"Whoever first captures decision traces in a high-value domain creates a compounding asset and moat." — Foundation Capital

- [[context-engineering]] — the static knowledge base; decision traces are the dynamic history beside it
- [[antifragile-life-design]] — compound learning = antifragility: system gets stronger from use
- [[harness-engineering-summary]] — harness ratchet + decision compound = two flywheel mechanisms for solo dev
