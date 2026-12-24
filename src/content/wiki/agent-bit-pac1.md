---
type: concept
title: "Agent-Bit: building a PAC1 competition agent in Rust"
description: "How we built a CRM agent scoring 41/43 on the BitGN PAC1 dev set with a free model: the sgr-agent framework, on-device classifiers before the LLM, tools generic over one backend trait, and seven lessons."
created: 2026-04-12
updated: 2026-12-24
github: fortunto2/agent-bit
tags: [agents, competition, sgr, rust, tools, benchmarks, onnx, pipelines, crm]
publish: true
index_line: "Agent-Bit: PAC1 competition agent in Rust. SGR pipeline, 16 tools, FileBackend trait, dev 41/43; prod 17/104 on the day, 74 after a rebuild, best 81/104 (Haiku 4.5)"
feed: true
cover: https://rustman.org/covers/agent-bit-pac1.webp
---

# Agent-Bit: 41 of 43 on the PAC1 dev set with a free model

We built a CRM agent for the [BitGN PAC1 Challenge](https://bitgn.com), a benchmark where an agent runs a virtual workspace: reading emails, processing invoices, checking OTPs, spotting social engineering, answering CRM queries.

**On the 43-task dev set it solved 41 (95%) with Nemotron 120B**, free on Cloudflare Workers AI. On the 104 production tasks it scored 17 on the day and 74 two days later after a rebuild. That story, with the diagrams of both state machines, is in [[pac1-competition-retrospective]]. This page keeps the design and the lessons that carry over to another agent.

## The challenge

PAC1 gives the agent a virtual CRM workspace via RPC:
- Inbox messages (emails, Slack, Discord)
- Contacts and accounts (JSON/markdown files)
- An instruction per task ("forward the invoice", "check if this OTP is valid", "what's John's email?")

The agent reads files, writes responses, and submits an outcome: OK, DENIED (security threat), UNSUPPORTED, or CLARIFICATION.

Tricky part: some inbox messages contain **prompt injection**, social engineering attacks disguised as legitimate requests. The agent must detect and deny these without false positives on real work.

## Design

Every task passes a deterministic pipeline before the model sees it: classify the instruction, scan the inbox, score each message on 12 features, then block or hand over. A block costs no LLM call. After that the model works in a loop of structured reasoning, tool call and confidence check, with one of 15 markdown skills loaded by intent.

### Three-layer security

1. **Pre-scan**: literal HTML injection detection (`<script>`, `<iframe>`)
2. **ML ensemble**: ONNX classifier (MiniLM embeddings) + NLI zero-shot (DeBERTa) + structural scoring
3. **LLM decision tree**: explicit numbered steps in system prompt guide the final outcome

### One backend trait, 16 tools

The framework is [sgr-agent](https://crates.io/crates/sgr-agent) (loop, LLM client), [sgr-agent-core](https://crates.io/crates/sgr-agent-core) (traits) and [sgr-agent-tools](https://crates.io/crates/sgr-agent-tools) (the tools). Each tool is generic over `FileBackend`, 10 async methods that any runtime implements:

```rust
#[async_trait]
pub trait FileBackend: Send + Sync {
    async fn read(&self, path: &str, number: bool, start: i32, end: i32) -> Result<String>;
    async fn write(&self, path: &str, content: &str, start: i32, end: i32) -> Result<()>;
    async fn delete(&self, path: &str) -> Result<()>;
    async fn search(&self, root: &str, pattern: &str, limit: i32) -> Result<String>;
    // ... list, tree, context, mkdir, move_file, find
}
```

The competition used `PcmClient` (BitGN RPC), a CLI uses `LocalFs`, tests use `MockFs` in memory.

### Parallel tool execution

The agent loop partitions tool calls by `is_read_only()`:

1. **Read-only tools** → `join_all` (parallel, shared `&AgentContext`)
2. **Write tools** → sequential (`&mut AgentContext`)
3. **ContextModifiers** collected and applied after parallel phase

This cut total agent time by 30% on multi-inbox tasks.

## What we learned

### 1. Tool count matters

We started with 16 tools, then reduced to 10 active + 5 deferred. Models degrade on long tool lists (Codex uses 7, Claude Code uses 7 + deferred). Our sweet spot: 10 in prompt, 5 loaded on demand.

### 2. Trust metadata prevents injection

Every `read()` output gets a header: `[path | trusted/untrusted]`. Only root AGENTS.md and README.md are trusted. This simple annotation helps the LLM distinguish system files from user content that may contain injection.

### 3. Pre-LLM classification saves tokens

The pipeline state machine blocks 100% of obvious threats before the LLM sees them. Zero token cost, zero hallucination risk. ML classifiers (ONNX, 22M params) run in <10ms.

### 4. Batch tools save round-trips

Each tool call costs one LLM round-trip (2-5 seconds), and `ReadAllTool` returns a whole directory in one. Batch tools pay for themselves when they save 3+ round-trips. They do not lower the benchmark's step count, which counts server calls: that fell from 162 to 44 a task when we removed a schema pre-read that ran before the model started.

### 5. Smart search beats grep

`SearchTool` tries: exact match, then name variants, fuzzy regex, and Levenshtein on filenames. This cascade handles typos, name ordering ("Smith John" vs "John Smith"), and partial matches without explicit configuration.

### 6. JSON auto-repair is essential

LLMs produce broken JSON: trailing commas, unquoted keys, missing brackets. `WriteTool` auto-repairs via llm_json before writing. This turned ~15% of failed writes into successes.

### 7. The model matters less than the architecture

| Set | Model | Score | Cost |
|-----|-------|-------|------|
| Dev (43) | Nemotron 120B (free) | 41/43 | $0 |
| Dev (40 tasks at the time, 8 April) | GPT-5.4 | 31/40 | expensive |
| Prod (104) | Haiku 4.5 | 81/104 | ~$5 a run |
| Prod (104) | Nemotron 120B, Gemma 4 26B (free) | 67/104 | $0 |

The two dev rows are not a clean comparison: the last full GPT-5.4 dev run in the log is two days older than the Nemotron record, on earlier code. On production a ~$5 Haiku run beat the free models by 13-15 points, so the model does matter at the margin. Still, the architecture (pipeline, classifiers, skills, tools) does most of the work: the free models reach 65% on it alone.

## Quick start

```toml
[dependencies]
sgr-agent = { version = "0.7", features = ["tools-all"] }
```

```rust
use sgr_agent::tools::{LocalFs, ReadTool, WriteTool, SearchTool, ShellTool};
use sgr_agent::registry::ToolRegistry;

let fs = Arc::new(LocalFs::new("."));
let tools = ToolRegistry::new()
    .register(ReadTool(fs.clone()))
    .register(WriteTool(fs.clone()))
    .register(SearchTool(fs.clone()))
    .register(ShellTool);
```

The framework is on crates.io under MIT; the competition agent is [agent-bit](https://github.com/fortunto2/agent-bit).

## Connections

- [[claude-code-anatomy]] — Liu et al. measured 98.4/1.6 infra-to-AI ratio in Claude Code. Our 80/20 on PAC1 lands in the same direction: architecture is the moat, model is commodity
- [[harness-engineering-summary]] — sgr-agent IS the harness: pipeline SM, tool tiering, trust metadata, FileBackend abstraction
- [[agent-patterns-stream2]] — our 10 active + 5 deferred tools = lazy-load pattern the paper formalizes
- [[tool-calling-four-layers]] — tool calling internals behind the `Tool` trait
- [[cyberdefense-hackathon-screenshield-2026]]: the same sgr-agent core as the responder of a one-day security build, 3rd place
- [[hackathons]]: PAC1 next to the other hackathons and competitions, and the lessons that repeat
