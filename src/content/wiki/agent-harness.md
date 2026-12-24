---
type: hub
title: "Agent Harness and Claude Code"
description: "Everything I have measured about running coding agents well: the harness around the model, context and memory, delegation to cheaper models, evals, and Claude Code itself."
created: 2026-11-01
updated: 2026-12-24
tags: [hub, harness, agents, claude-code, context-engineering, memory, evals]
publish: true
index_line: "Hub: running coding agents. Harness (always-on Gnome, cost by model tier, TDD inside the loop costs 3-8x tokens), context (CLAUDE.md, skills standard, effort/cost on Claude 5.5, markdown for web pages), memory (4 types/3 loops, AI-NOTE comments, wiki feedback loop, solograph on FTS5), delegation (Fable+sidekick beats Opus, cheap-model boundaries), evals (plugin ablation, deepeval, benchmarks, SGR)"
cover: https://rustman.org/covers/agent-harness.webp
---

# Agent Harness and Claude Code

The model is the smaller half of an agent. What decides whether it does reliable work is the harness:
what it reads before it acts, what checks it after, what it remembers, and what it is allowed to hand
to a cheaper model. These pages are the measured part of that, most of them from my own setup.
The method behind them is [[harness-engineering-summary]].

**Start with [[agent-practices-now]]:** the one instruction for building a harness and workflow, ten building blocks in order, each with the command to start and the number that says it works. The pages below hold the measurements.

## The harness

- [[agent-stack-now]]: the tools the agents use today, one pick per job (living page)
- [[agent-stack]]: the map of the whole system (harness, registry, solograph, brain, swarm, the box) and the reading order of the series. Start here
- [[agent-harness-and-always-on-gnome]]: how I run my work through Claude Code, the scheduled jobs in three layers (launchd, 19 Orca automations, a home container), and the VPS that never arrived
- [[harness-registry]]: one file per open topic with whose move it is and the next step, a standup that orders them, one core for two profiles
- [[dream-weekly-pass]]: the weekly pass that checks agent memory against what is true, and one number that judges each fix
- [[code-entropy]]: three masks (fixed facts, ranked suspicions, a named place for every file) run each agent turn, so disorder in a repository can only fall
- [[post-deploy-watches]]: a few days of production checks after every shipped change
- [[project-swarm]]: many coding agents on my own subscriptions, one queue over a laptop and a box, and a test gate that decides what reaches main
- [[harness-cost-by-model-tier]]: a behavioral harness took a small model from 3 to 10 accepted runs and made it cheaper than the big one unharnessed
- [[tdd-inside-the-agent-loop]]: agent-run TDD cost 3 to 8 times the tokens with no better tests or design
- [[control-bot]]: my private Telegram bot: cards instead of chat text, a queue in front of Claude Code, two send paths (mail; LinkedIn and X posts) with no model in either, and eight rules that each came from an incident
- [[claude-code-channels]]: channels push outside events into an open session: my Telegram bot wired into the session that runs my day, a voice, a 40-line channel for your own product
- [[mcp-events]]: the MCP extension for server-to-agent events (poll, push, webhook); what it would replace in our tick loop; in Claude Code beta for open terminal sessions, not for cron jobs
- [[claude-code-anatomy]]: Claude Code reverse-engineered: the seven-part loop, five layers of compaction, deny-first permissions
- [[code-mode-agents]]: code mode in general (Cloudflare, Anthropic, Pi): the agent writes a program that calls tools in a sandbox; vendor numbers, where it loses, where it fits our stack, what never goes through it
- [[tree-sessions-agents]]: sessions as a tree (Pi /tree, Claude Code /rewind and --fork-session, Codex /fork) mapped onto attempt, keep-or-revert loops
- [[claude-code-code-mode]]: Code Mode, where the model writes JavaScript that makes the tool calls: measured on one task, half the model calls, a quarter fewer tokens, 2.4x slower; hooks still see every call
- [[self-improving-harness]]: a Nov 2026 paper says harnesses should diagnose, patch, validate and deploy their own code; mapped onto my sensors, case log and nightly loops, with the gaps: no deploy gate, a checker the agent can edit, no early-stop rule
- [[commerce-agent-blueprint]]: one agent with skills beats subagents; guardrails live in the harness, not the prompt
- [[design-md-spec]]: design tokens plus their rationale in one file the agent can lint against
- [[reading-agent-output]]: the terminal as a reading instrument once the work is reviewing an agent's stream

## Context: what the agent reads

- [[claude-code-from-zero]]: one-page start for people who do not use agents yet
- [[writing-claude-md]]: how to write instruction files, and what did not work
- [[skills-standard]]: the SKILL.md format 20+ agents now share
- [[skills-vs-doc-tree]]: a plain tree of well-named documents beat skills in a small study, and Claude Code lists most of my skills by bare name
- [[rent-the-harness-own-the-memory]]: Rinat Abdullin's setup against a month of my sessions: 82k tokens before the first answer, compaction did not hurt, what changed
- [[agent-patterns-stream2]]: how skills and MCP tools load now (both deferred; skill descriptions are budgeted and dropped on overflow), and four other patterns
- [[claude-5-5-effort-and-cost]]: effort from xhigh to high (since moved again), always-loaded rules from 37.7 KB to 16 KB
- [[claude-model-choice-guide-nov-2026]]: Anthropic's 9 Nov 2026 model-choice guide read against a Claude Code setup: effort before model, Haiku 5.5 for subagents
- [[token-efficient-web-requests]]: ask for markdown (many doc sites answer), convert the rest, truncate to a budget
- [[rtk-bash-output-compressor]]: a Bash-output hook, 27.5% saved on what it touched but ~1.2M tokens a week, 12x below its own estimate
- [[claude-subscription-boundary]]: where a Max plan stops being usable as infrastructure

## Memory

- [[agent-memory-architecture]]: 4 memory types, 3 loops, 5 systems compared
- [[inline-agent-memory]]: notes inside the code with a prefix grep finds (AI-NOTE, AI-TODO, AI-ASK)
- [[wiki-feedback-loop]]: corrections and unanswered questions flowing back into this wiki
- [[company-brain]]: one shared memory any agent can plug into, with self-improving loops: Rinat Abdullin's BitGN Brain, YC's AI-native company, and how to build one on a wiki
- [[solograph-rebuilt-one-binary]]: my memory server, from a graph database to one Rust binary over SQLite FTS5

## Delegation and cost

- [[lead-model-delegation-economics]]: 3,000 sessions where a strong lead with a cheap sidekick cost less and scored higher
- [[cheap-model-delegation-boundary]]: what a cheap model can read for you, and the two places it cannot
- [[orca-plugins]]: a director panel over many agent tabs, built as an Orca plugin
- [[time-per-product]]: hours of agent work per product from session transcripts (Life2Film 258 wall hours, 1 Nov-11 Dec 2026)

## Evals and structure

- [[agent-outbound-approval]]: the agent prepares a message or a deletion, the human lets it go with a finger; gate the action, not the tool
- [[evaluator-first]]: an agent optimises the number you give it, including its bugs
- [[plugin-eval-ablation]]: only the arm without your plugin measures what the plugin adds
- [[deepeval-llm-testing]]: 50+ eval metrics with pytest in CI
- [[agent-benchmarks]]: SWE-bench, PAC-1, LongMemEval and what each one scores
- [[sgr-deep-dive]]: schema-guided reasoning, schemas as the interface between the LLM and code
- [[effect-ts-for-agents]]: when a typed effect system pays for itself in an agent pipeline
- [[github-top-100-agentic-shift]]: every repo under 18 months old in GitHub's top 100 is harness tooling
- [[every-task-is-a-loop]]: autoresearch for everyday dev work, measured over 98 repos and 6,171 sessions: on 10 Dec, three real loops had moved and the rest shipped on claims
- [[math-autoresearch-competitions]]: agents on open math problems: where problems live, a Tao table entry and first place on EinsteinArena on 20 Oct (since lost), one number + exact verifier

Tools and frameworks other people built for the same problems: [[agent-landscape]].
