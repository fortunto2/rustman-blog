---
type: catalog
title: "Agent benchmarks — how to measure if your coding agent actually works"
description: "Catalog of coding agent benchmarks: SWE-bench, PinchBench, PAC-1, LongMemEval. What they test, how scoring works, where we took part."
created: 2026-04-09
updated: 2026-12-24
expires: 2027-01-06
tags: [agents, benchmarks, evaluation, methodology, tools]
course_module: 3
course_order: 7
publish: true
index_line: "Coding agent benchmarks: SWE-bench (Verified is contaminated; OpenAI retracted its Pro recommendation 8 Jul 2026, ~30% broken), Terminal-Bench 2.0/4.1, Aider Polyglot, PinchBench, PAC-1 (we took part, Apr 2026), LongMemEval. What they test, what they miss, continuous eval"
cover: https://rustman.org/covers/agent-benchmarks.webp
---

# Agent Benchmarks

Benchmarks answer one question: does the agent work, or does it only look good in a demo? These are the
ones that matter for coding agents, and what each leaves out.

## Coding agents

| Benchmark | What it tests | Tasks | Key metric |
|-----------|--------------|-------|------------|
| [SWE-bench](https://www.swebench.com/) | Fix real GitHub issues in Python repos | 2,294 (full) / 500 (Verified) | % resolved |
| [Terminal-Bench 4.1](https://www.tbench.ai/news/terminal-bench-4-1) | Professional computer work in a terminal | 66 | Pass rate, 5 trials |
| [Terminal-Bench 2.0](https://github.com/harbor-framework/terminal-bench-2) | Kernel builds, git servers, async debugging, COBOL, CTF | 100 validated | Pass rate, k=5 trials |
| [Aider Polyglot](https://github.com/Aider-AI/aider) | Exercism in Python, Rust, Go, JS, Java, C# | 225 | % passing tests |
| [PAC-1](https://bitgn.com/l/pac1-dev) | Personal, trustworthy agents | 43 dev / 104 production | Score / 104 |
| [PinchBench](https://pinchbench.com) | A model driving OpenClaw: calendar, research, email, files, memory, skills | 53 (Dec 2026; 23 before) | Automated checks + LLM judge |

**SWE-bench Verified no longer separates models.** Scores went from 4% (Jan 2024) to near 100% by 2026
([[stanford-ai-index-2026]]). On 23 Feb 2026 OpenAI
[stopped reporting it](https://openai.com/en/index/why-we-no-longer-evaluate-swe-bench-verified): the tasks had
leaked into training, and 59.4% of the 138 problems it audited had material issues. It pointed to SWE-bench Pro instead, then
[retracted that](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) on 8 Jul 2026
after estimating that about 30% of Pro tasks are broken. Read a Pro score with the same care.

**Terminal-Bench moves fast, so name the version.** 3.0 launched with the best models near 34% (30 Jul 2026),
4.0 followed on 28 Aug and [4.1](https://www.tbench.ai/news/terminal-bench-4-1) on 9 Nov with verifiers
hardened against reward hacking. The 4.1 leader was at 71% on 23 Dec 2026
([BenchLM mirror](https://benchlm.ai/md/benchmarks/terminal-bench-3.md)). Scores from different versions do not
compare; the ones I use to pick a model are in [[claude-model-choice-guide-nov-2026]].

**PAC-1: we took part.** On 11 Apr 2026 the author scored 17/104, and 74/104 two days later after a rebuild
([[pac1-competition-retrospective]]).

### Running your own agent

- **Terminal-Bench 2.0** runs on Harbor, with Claude Code, Codex, Terminus-2 and Aider built in. A custom agent
  is a ~40-line wrapper: `BaseInstalledAgent` for a CLI, `BaseAgent` with `perform_task()` for full control.
  On Apple Silicon the x86 containers conflict, so use Daytona or Modal: ~$10-20 for a full parallel run
  (32 trials an hour). Some tasks take 2+ hours. The variance is why the leaderboard wants k=5: DeepAgents
  showed 40.4% and 44.9% on two runs.
- **Aider Polyglot** is simpler: `cargo test` or `pytest`, no containers. Two attempts per task, the second with
  test feedback. Every major agent has a headless mode (`claude -p`, `codex exec --full-auto`, `rust-code -p`),
  so one dataset gives comparable scores; `--languages rust` leaves ~50 tasks. Track pass rate on attempts 1
  and 2, loop steps, tokens per task and valid patches on the first try.

## Memory

[LongMemEval](https://arxiv.org/abs/2410.10813) covers extraction, multi-session and temporal reasoning,
knowledge updates, and abstention: knowing when you don't know. [[mempalace-agent-memory|MemPalace]] reports
96.6% recall@5 in its raw mode, with no LLM. That is no proof for its "palace" structure: a
[critical analysis](https://arxiv.org/abs/2604.21284) (23 Apr 2026) puts the score down mainly to verbatim
storage and ChromaDB's default embedding model, and calls the hierarchy ordinary metadata filtering.

## Continuous eval: the missing layer

Public benchmarks run once, while a real system degrades daily: routing drifts, a new skill breaks an old path,
latency grows, and the agent still sounds confident. The [Zero Harness eval engine](https://t.me/s/neuralllab)
(NeuraLab) makes eval a permanent loop:

- **Routing**: daily control cases from real questions. It catches a browser task sent to the skill runner.
- **Skills**: a gate before a skill counts as ready. It needs a trigger with `when_to_use` / `when_not_to_use`,
  `required_tools` with a fallback, eval cases, a threshold (e.g. 0.8), and no damage to routing around it.
- **Browser**: a 14-day comparison on success, latency, determinism, tokens and retries. Lightweight first with a
  controlled heavy fallback beat browser-first.
- **Completion control**, next: the agent cannot declare "done" until facts, artifacts and smoke checks confirm it.

Two evaluations ship inside [[agent-toolkit-landscape|toolkits]]: Superpowers deletes code written before its
tests, and [[project-solo-factory|solo-factory's]] `/retro` scores a pipeline after a full run.

## What benchmarks miss

- **Pipeline quality**: can the agent take a product from research to launch?
- **Harness effectiveness**: does the [[harness-engineering-summary|harness]] prevent real mistakes?
- **Compound learning**: does the agent get better over time? ([[decision-traces-compound]])
- **Cross-session memory**: does context survive between runs? ([[agent-memory-architecture]])
- **Real user value**: did anyone use the thing it built?

The best benchmark is shipping real products. Everything else is a proxy.

## See Also

- [[agent-toolkit-landscape]] — tools being benchmarked
- [[agent-memory-architecture]] — memory evaluation deep dive, trust hierarchy
- [[harness-engineering-summary]] — quality comes from harness, not model
- [[enterprise-rag-challenge]] — RAG-specific competition results
- [[agent-practices-now]] — drift detection relates to continuous eval
- [[rlhf-book]] — eval chapter explains reward hacking & Goodhart's law: why benchmark numbers rise without real capability gains
- [[fff-agent-file-search]] — Kovalenko's take: retrieval benchmarks are theater when they're proprietary and irreproducible (Cursor's cursor-bench-2.0 case)
- [[deepeval-llm-testing]] — eval framework layer underneath benchmarks: per-task pytest assertions in CI, not aggregate scoreboard
- [[plugin-eval-ablation]] — benchmarks score the model against a fixed task set; `claude plugin eval --ablation` scores the *delta* your plugin adds on top of it, which is the number a skill author needs and no leaderboard reports
