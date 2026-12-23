---
type: concept
title: "Claude Code anatomy — 98.4% infrastructure, 1.6% AI decisions"
description: "Reverse-engineering of Claude Code v2.1.88 (Liu et al., 2026). Seven-component agentic loop, five-layer context compaction, deny-first permissions. Empirical proof that harness eats the model — 98.4% of a production agent's code is operational scaffolding, not LLM logic."
created: 2026-04-20
updated: 2026-10-27
tags: [agents, harness, claude-code, context-compaction, permissions, architecture, research]
publish: true
source_url: "https://arxiv.org/abs/2604.14228"
index_line: "Liu et al. (2026) reverse-engineered Claude Code v2.1.88: 98.4% operational infrastructure, 1.6% AI logic. Seven components, five-layer context compaction, deny-first permissions (93% approved = fatigue). Empirical proof that harness eats the model"
cover: https://rustman.org/covers/claude-code-anatomy.webp
---

## Key Takeaways

Liu et al. (VILA-Lab, April 2026) reverse-engineered Claude Code v2.1.88 and counted the bytes. **Only 1.6% of the TypeScript codebase is LLM decision logic. The other 98.4% is operational infrastructure** — context compaction, tool routing, permissions, session persistence, error recovery. This is the first empirical measurement of the [[harness-engineering-summary|harness engineering]] thesis: as base model capabilities converge, the moat moves from prompting tricks to deterministic scaffolding around the model.

The system funnels every interaction — slash commands, hooks, MCP calls, subagent spawns — into a **single unified agentic loop** formalized as `S_{t+1} = compact(S_t ∪ {A_t, O_t})`, where `A_t = f_LLM(S_t)`. Seven components separate reasoning from execution. The LM is trusted to make local decisions; the harness enforces global safety, memory, and recovery.

## Architecture map

```mermaid
flowchart TB
    User([User input]) --> Loop{Unified<br/>agentic loop<br/>S_t+1 = compact S_t ∪ A_t O_t}

    subgraph Reasoning["1.6% — LLM decisions"]
        LLM["f_LLM(S_t) → A_t"]
    end

    subgraph Harness["98.4% — operational infrastructure"]
        Ctx[Context compaction<br/>5-layer pipeline]
        Perm[Deny-first<br/>permission gate<br/>G A_t S_t = 1]
        Tools[Tool router<br/>hooks • skills •<br/>plugins • MCP]
        Mem[Session memory<br/>append-only JSONL<br/>+ worktree isolation]
        Rec[Error recovery<br/>+ subagent dispatch]
    end

    Loop --> LLM
    LLM --> Perm
    Perm -->|approved| Tools
    Perm -->|denied| User
    Tools --> Ctx
    Ctx --> Mem
    Mem --> Loop
    Rec -.->|fallback| Loop

    classDef tiny fill:#fef3c7,stroke:#d97706,stroke-width:2px
    classDef huge fill:#dbeafe,stroke:#2563eb,stroke-width:2px
    class LLM tiny
    class Ctx,Perm,Tools,Mem,Rec huge
```

The loop itself is trivial; the gravity is in the five boxes around it.

## The five-layer context compaction pipeline

Bounded token windows are managed by a lazy-degradation ladder — cheapest operation first:

1. **Budget reduction** — swap oversized raw outputs for reference pointers
2. **Snip** — trim older, less relevant history
3. **Microcompact** — fine-grained, cache-aware compression to preserve prompt caching economics
4. **Context collapse** — read-time projection that merges messages visually without deleting
5. **Auto-compact** — invoke the model itself to summarize state

This sequential graduation maximizes working memory while minimizing cache invalidation. It is [[context-engineering|context engineering]] operationalized — not a single `CLAUDE.md` file, but a whole compression economy.

## Deny-first permissions and the 93% problem

Authorization runs on **deny-first** logic: explicit declarative rules → trust mode (strict planning → auto-execution) → optional ML classifier for intent safety. Action executes only if `G(A_t, S_t) = 1`. Permissions are deliberately **not serialized across session resumption** — safety-critical state is ephemeral by design.

The paper's uncomfortable finding: **~93% of permission prompts are approved by users.** The gate exists but approval fatigue compromises it. Deterministic guardrails solve the machine-side problem but create a [[agent-practices-now|human discipline]] problem. Any serious harness design has to account for this — more prompts ≠ more safety once fatigue saturates.

## Extension mechanisms ranked by token cost

The paper maps four extension tiers by their default context footprint — close to our own notes on [[agent-patterns-stream2|how skills and MCP tools load]]:

- **Hooks** — zero default context (fire on event, bring nothing into the prompt)
- **Skills** — minimal instruction sets (lazy-load on trigger)
- **Plugins** — medium-cost packaging
- **MCP servers** — tool schemas are deferred behind tool search by default: the agent sees tool names and server instructions until it loads a tool (a server can mark tools `anthropic/alwaysLoad` to skip that)

Implication: the skills listing is budgeted (about 1% of context), so with many skills most reach the model as bare names and routing by description weakens (see [[skills-vs-doc-tree]]). MCP servers are cheap to connect now, but each loaded tool schema still costs context.

## Architectural contrast

| System | Safety approach | Execution model |
|--------|----------------|-----------------|
| Claude Code | Deny-first permissions + worktree isolation | Single Unix-like agentic loop, minimal invasive |
| SWE-Agent / OpenHands | Heavy Docker containerization | Isolated execution environment |
| LangGraph | Typed state graph with nodes and edges | Constrain cognitive paths |
| Aider | Git as safety net (rollback) | VCS-centric |

Claude Code's bet: trust the model's local reasoning, constrain only *execution*. This is the opposite of LangGraph-style cognitive scaffolding. The richer the model, the more the answer moves from "shape the thoughts" to "shape the environment."

## Validated on our own stack

We came to the same conclusion independently, building [[agent-bit-pac1|Agent-Bit for PAC1]]. Our Rust `sgr-agent` framework solved 41 of 43 dev tasks on BitGN with **Nemotron 120B (free)**, the same score as the paid GPT-5.4, because the architecture carries the weight, not the model:

- **Pipeline state machine before the LLM** (classify → scan inbox → security check → ready) blocks 100% of obvious threats with zero tokens. Mirrors Claude Code's deny-first gate, just earlier in the loop
- **Trust metadata on `read()`** (`[path | trusted/untrusted]`) is the micro-equivalent of the deny-first permission model — annotation gives the LLM a safety hint without blocking reasoning
- **10 active + 5 deferred tools** matches the paper's hook/skill/plugin/MCP tiering: heavy schemas stay out of context until invoked
- **FileBackend trait** = Unix-like abstraction: same agent code runs against RPC (PAC1), local FS, or mock. Same "constrain execution, trust reasoning" bet Claude Code makes

Empirical parallel: paper says 98.4% infra / 1.6% AI logic. Our experience says architecture ≈ 80% of outcome, model ≈ 20%. Same direction, same moat.

## Structural trade-offs

The paper doesn't only celebrate. It names the costs:

- **+40.7% code complexity** in projects heavily assisted by agent tooling (external studies cited) — agents optimize for task completion, not global coherence
- **Subagent isolation** means optimal *local* decisions without full global codebase awareness. Lossy compression accelerates this
- **Human mastery atrophy** — "developer's neural connectivity and codebase comprehension demonstrably atrophy" with sustained delegation
- **Approval fatigue** (see above) — automated safety gates erode human oversight over time

The architectural tension: **immediate capability amplification vs long-term preservation of codebase coherence and human mastery.** Harness design has to make a deliberate bet on this axis, not just maximize task throughput.

## What others found since (Oct 2026)

- **Fatigue hits your own checks too.** Dan McAteer ([Latent Space, Oct 2026](https://www.latent.space/p/claude-mods)) wrote a Claude Code mod that reviews every turn that edits a file, runs a command or makes 8+ tool calls: it fired on 99 of his 111 turns, he started skimming it, and each check costs about 5-6k input-equivalent tokens on a 50k-token session (reported, the mod README's estimate). A check that speaks on nearly every turn is the 93% problem again, and mods run unsandboxed with the user's permissions.

## Connections

- [[harness-engineering-summary]] — the thesis this paper validates empirically. Now we have a number: 98.4%
- [[context-engineering]] — the five-layer compaction is a concrete implementation of "context as code, not chat history"
- [[writing-claude-md]] — CLAUDE.md is the root node of the seven-component architecture; this paper shows what sits behind it
- [[agent-toolkit-landscape]] — paper explicitly frames Claude Code against LangGraph, SWE-Agent, OpenHands, Aider. Different safety bets
- [[agent-patterns-stream2]]: how skills and MCP tools load now (both deferred; skill descriptions are budgeted and dropped on overflow)
- [[agent-practices-now]] — 93% approval = the human drift problem; deterministic gates do not solve discipline
- [[agent-sandboxing]] — worktree isolation + deny-first is the execution-level equivalent of VM sandboxing
- [[agent-mistake-fix-harness]] — fixing the harness when an agent fails assumes the harness is 98.4% of the system. Now measured
- [[decision-traces-compound]] — append-only JSONL transcripts are the memory substrate for trace-based learning
- [[agent-bit-pac1]] — our independent validation: 41/43 on the PAC1 dev set with Nemotron 120B (free) because the Rust harness does 80% of the work. Same deny-first + tool tiering + Unix-like backend abstraction
- [[pac1-competition-retrospective]] — competition retrospective: architecture beats model — same lesson the Claude Code paper measures
- [[fff-agent-file-search]] — Kovalenko's retrieval-layer thesis: compaction wipes the agent's working set, so the tool (not the model) has to carry frecency/combo/git context
- [[conductor-parallel-agents]] — if the model is 1.6% of the system, multiplying model instances costs almost nothing; Conductor productizes that insight as a Mac GUI
- [[reading-agent-output]] — the same 98.4%-is-harness logic applied to the human side of the loop: the terminal is part of the harness, and its defaults were tuned for typing
- [[commerce-agent-blueprint]] — the same ratio seen from the vendor's product side: one model in one loop, and everything that makes it safe or fast is scaffolding around it

## References

- Liu, Zhao, Shang, Shen — *Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems* (arXiv:2604.14228)
- GitHub: `VILA-Lab/Dive-into-Claude-Code`
- Review: arxiviq.substack.com/p/dive-into-claude-code-the-design
- Target: Claude Code v2.1.88 (TypeScript source)
- [[rtk-bash-output-compressor]] — a PreToolUse hook in practice: rewrites Bash commands, measured saving, and the partial-output risk
