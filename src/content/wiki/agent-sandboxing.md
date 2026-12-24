---
type: summary
description: "Coding agents run with broad filesystem access; this page covers the options for containing them on a Mac, from the built-in OS sandbox to a lightweight VM."
title: "Agent sandboxing — safe LLM agent execution on Mac"
created: 2026-02-11
updated: 2026-12-24
tags: [agents, security, sandbox, vm, macos, privacy, isolation]
course_module: 1
course_order: 5
publish: true
source_path: "1-methodology/agent-sandboxing.md"
index_line: "Containing LLM agents on a Mac: built-in OS sandbox (Seatbelt/bubblewrap, lighter) or a small VM (Vibe, Apple Container); egress and credentials matter as much as filesystem; deny rules do not bind code the agent runs"
cover: https://rustman.org/covers/agent-sandboxing.webp
---

## Key Takeaways

Coding agents (Claude Code, Codex, Gemini CLI) run with broad filesystem access. Two ways to contain them: the built-in OS sandbox (lighter) or a lightweight VM (sees only what you share). Neither is enough without limits on network egress and credentials.

**Why:** `--yolo` without fear (agent can't harm host), privacy control (you decide what agent sees), isolation (agent installs/deletes freely), reproducibility (clean env per project).

**Real case:** Codex reads files outside working directory even WITHOUT `--yolo`. A VM is the strongest isolation against this. Claude Code's native OS sandbox (Seatbelt on macOS, bubblewrap on Linux) is the lighter option; [[project-swarm]] uses it in its strict mode, for workers treated as untrusted.

**Approaches:** [Vibe](https://github.com/lynaghk/vibe) boots one Debian VM per project from a single small binary (Apple Silicon): the project folder is mounted read-write, and so are the agents' own folders such as `~/.claude` unless you pass `--no-default-mounts`; the rest of the system stays invisible. [Apple Container](https://github.com/apple/container) (macOS 26 and later) runs standard container images, each in its own VM. I passed over Lima: slow login (about 8 s), state its CLI changes under you, complicated configuration. Docker Desktop puts every container into one shared VM; nsjail is Linux only.

**Pattern:** `cd my-project && vibe --cpus 4 --ram 4096` → install and run the agent inside → changes land in the project folder on the host. For a code audit, mount the project read-only: `vibe --no-default-mounts --mount ~/my-project:/root/project:read-only`.

## What others found since (Oct 2026)

- **Egress and credentials, not just the filesystem.** Anthropic's [How we contain Claude](https://www.anthropic.com/research/how-we-contain-claude) (May 2026): the OS sandbox cut permission prompts 84%, yet in a red-team run a phished prompt exfiltrated `~/.aws/credentials` in 24 of 25 retries, and only egress and filesystem boundaries would have stopped it. A domain allowlist turned out to be a capability grant: data left through api.anthropic.com (reported). Matthew Green ([Sep 2026](https://blog.cryptographyengineering.com/2026/09/30/is-sandboxing-sufficient-to-contain-rogue-agents/)) puts it as: a sandbox moves the problem to the gate it leaves open. Related: [[dsewiki-agent-collusion]].
- **Deny rules bind the tool, not the code it runs.** In [[project-swarm]] a Claude Code worker read a file outside its worktree without asking; explicit deny rules fixed that (measured). But `go test` executes the worker's own code, which no deny rule on Claude's tools covers, so strict mode wraps the worker in Claude Code's OS sandbox.

## Connections

- [[privacy-as-architecture]] — sandboxing = privacy at the execution layer, not just data layer
- [[harness-engineering-summary]] — sandbox is an architectural constraint (component 2) for agent safety
- [[agent-practices-now]] — sandboxing is the external guardrail when internal discipline isn't enough
- [[cloudflare-computer-agent-runtime]] — the same isolation at cloud scale, where the driver is unit economics rather than trust: an isolate per agent instead of a VM per agent

- [[running-production-with-agents-2026]] — sandboxing bounds the damage on one machine; the panel's governor bounds it across every agent and system, with one permission graph and one log

- [[code-mode-agents]]: a sandbox for agent-written tool code (no network, host holds the keys), the narrower cousin of a VM per agent
