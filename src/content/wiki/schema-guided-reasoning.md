---
type: concept
description: "Schema-Guided Reasoning (SGR): all projects built from schemas to logic, not the other way around. Schemas are the contract between AI agent, business logic,..."
title: "SGR — schemas first, logic second, UI last"
created: 2026-04-07
updated: 2026-12-24
tags: [sgr, schemas, ddd, pydantic, zod, methodology, rust]
course_module: 5
course_order: 2
publish: true
source_path: "1-methodology/dev-principles.md"
source_url: "https://abdullin.com/schema-guided-reasoning/"
index_line: "SGR: schemas → logic → UI. Agent reads Models/schemas/types/ first. Technical DDD implementation"
cover: https://rustman.org/covers/schema-guided-reasoning.webp
---

**Schema-Guided Reasoning (SGR):** all projects built from schemas to logic, not the other way around. Schemas are the contract between AI agent, business logic, and UI.

Order: **Define domain (typed schemas) → Then logic (services work with schemas) → UI last (displays schemas, doesn't parse strings).**

When an AI agent works on a project, it MUST:
- Read schemas first — `Models/`, `schemas/`, `types/` before any work
- Generate structured output through typed schemas, not strings
- Validate at boundaries — agent I/O goes through schema validation
- Document the domain — enums, value objects, aggregates as code, not comments

SGR is the technical implementation of DDD:
- Bounded Context → separate set of schemas
- Aggregate → root schema with nested ones
- Ubiquitous Language → field names and enums = language of business
- Value Objects → enums and typed wrappers

By stack: Pydantic (Python), Zod (TypeScript), SwiftData @Model (iOS), data class + kotlinx.serialization (Kotlin). See SGR in practice: [openai-oxide](https://github.com/fortunto2/openai-oxide) (Rust client with typed responses), [rust-code](https://github.com/fortunto2/rust-code) (structured agent loop).

**Skill:** `/sgr` in [solo-factory](https://github.com/fortunto2/solo-factory) — design and implement SGR pipelines (NextStep agent loop, analysis cascade, tool dispatch). Its references include the full guide and a working demo.

**Libraries:** [sgr-agent](https://github.com/fortunto2/rust-code) crate v0.7 (Rust core for SGR agents), [sgr-agent-core](https://github.com/vamplabAI/sgr-agent-core) (Python, 1K+ stars), [openai-oxide](https://github.com/fortunto2/openai-oxide) (typed Rust client).

## Your first business agent: what a team new to agents missed

Reviewing internal chat bots that developers had already built before a course (May 2026), the
same gaps came up in every one. None of them is about the model:

| Gap we found | Fix |
|---|---|
| A JSON reply described in the prompt, parsed by hand | Turn on structured output with the schema; then the prompt does not need to describe the format at all |
| Tools routed by the model writing a tool name in text, then `if/else` in code | Native function calling: tools declared as JSON schemas, the model picks one and fills typed arguments. Faster, cache-friendly, and the provider validates the shape |
| Domain words and column names the model does not know, retyped into prompts | Generate the domain description from the code's own types into the prompt. One source of truth: rename a field once |
| The router's decision not stored; the classifier checked only by unit tests on mocks | Log every step's input and output. You cannot improve a step you cannot see |
| No eval set ("evals take too much time and API money") | Twenty real examples with the expected answer per step is enough to start; run them on every prompt change. Anonymize production samples first. An LLM judge for free text, exact match for fields |
| Customer and counterparty names sent to the model as they are | Send ids or placeholders ("company 1"), keep the mapping and any step that needs the real data in your own code or a local model, restore names after the answer. Check what your provider logs and where it stores it |
| "Is the eval set something the agent should see?" | No: it is an exam, kept outside the prompt. It grows from real bug reports; one JSON object per line (JSONL) keeps it diffable as it grows. Cheaper models for the easy cases keep a full run affordable |
| "The agent says our architecture is strong" | An agent reviewing its own design is not a measurement. The eval set is |
| "The business wants a helper that can do everything" | A company agent needs boundaries: per-user permissions on its tools, request logging, limits, and a check for unusual requests (someone exporting everything). Write the attack cases into the eval set too |
| "How does the bot remember the conversation?" | It does not: the model is stateless. Your code stores each user's history and sends it again with every request; a provider's session feature only does the same on its side. Trim or summarize old turns, or cost grows with every message |
| "Is my bot an agent or a toy?" | An LLM call inside your own `if/else` is a workflow, and that is often the right thing for a business: you keep control. Move to an agent loop (the model picks the next tool until done) only where the steps cannot be fixed in advance |

Language does not matter: typed classes in Java, interfaces in TypeScript and Pydantic models in
Python are the same idea. What matters is that the schema is enforced at the boundary, not hoped for.

## What others found since (Oct-Nov 2026)

- **Turn strict mode on; don't assume it.** Armin Ronacher ([Better Models: Worse Tools](https://lucumr.pocoo.org/2026/7/4/better-models-worse-tools/), Jul 2026) saw Opus 4.8 and Sonnet 5 invent keys in nested tool arguments in about 20% of one session's edit calls, and `strict` tool mode removed them (reported). His reading: post-training inside a forgiving harness makes its flat schema shapes in-distribution and other shapes out of it. Keep schemas flat and enforce them.
- **SGR's author says the product architecture has not changed** (Rinat Abdullin, [post 952](https://t.me/llm_under_hood/952), 30 Sep 2026): quality as a trajectory, evals, SGR, feedback loops, hallucination triggers and moving to cheaper models still carry LLM products. What changed is the economics: a general agent did the first research pass of an old case in 14 minutes.
- **Put the contract in code** (Ilyas Salikhov's Exoskeleton on BitGN ECOM1, [insight](https://bitgn.com/insights/2026-06-15-ecom1-exoskeleton-insight), Jun 2026): gpt-5.4-mini only routes and judges; Python owns preflight security exits, an evidence ledger, a reference normalizer and a final formatter. 71.8 in the blind Speed round (TOP1), 74.7 Ultimate (#10), 97.4 on the live board later. The largest miss was still grounding references (15-17 zero-score tasks). This is SGR's "schema is the contract" pushed one step further: whatever a failure class makes predictable becomes code, not a prompt amendment.
- **Same harness, open models** ([research](https://bitgn.com/insights/2026-06-22-ecom1-open-models-research-insight)): reference discipline (right answer, wrong refs) is the error class spread across the most model families; cheap tokens did not make cheap task runs. Our [[agent-bit-pac1]] fork for ECOM1 logs the same thing as its #1 fail mode.
- **When the tool surface is wide, code mode instead of a tool union.** Rinat cut his memory server's MCP to two tools, `start` (session + SDK description) and `run` (Python in a server sandbox), and halved agent wandering; Cloudflare reports ~1000x fewer tokens for 2,549 tools the same way. A `Union[ToolA, ToolB]` dispatch stays right for a narrow, fixed surface. See [[company-brain]].


## Connections

- [[dev-principles-summary]] — origin: SGR section
- [[context-engineering]] — agent reading schemas first = context engineering for code
- [[harness-engineering-summary]] — schemas as architectural constraints (component 2)
- [[rlhf-book]] — RLHF = training-time alignment, SGR = inference-time alignment. Complementary strategies for the same goal
- [[deepeval-llm-testing]] — G-Eval applies the SGR pattern to the judge: rubric → structured (score, reasoning) output, not free-form opinion
- [[native-frontend-toolchain]] — codegen-from-OpenAPI is the frontend face of schema-first: "compilation becomes an integration test"
- [[jev-system-one]] — the opposite bet: Jev/Laya answer a closed Choice/Score/Noul taxonomy with calibrated confidence per answer, instead of arbitrary schemas with none

- See also: [[effect-ts-for-agents]] — Effect, the TypeScript reliability layer around execution, and when it is worth its learning curve.

- [[code-mode-agents]]: the same code-mode idea applied to the whole tool surface, with measured numbers and the cases where a plain tool union still wins
