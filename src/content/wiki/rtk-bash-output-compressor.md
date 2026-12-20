---
type: concept
title: "RTK: a Bash-output compressor for Claude Code, measured 12 days"
description: "RTK rewrites Bash commands so their output is shorter. Its own estimate said 14.8M tokens a week; twelve days of its counter showed about 1.2M a week, with the saving shrinking every day."
created: 2026-12-18
tags: [claude-code, hooks, tokens, quota, context-engineering, harness]
publish: true
learned_from: "3-inbox/2026-12-07-rtk-hook-enabled-07-12-2026-tuned-for-us-check-savings-14-12.md"
source_url: "https://github.com/rtk-ai/rtk"
index_line: "RTK (rtk-ai/rtk, Apache-2.0) PreToolUse hook rewrites Bash commands to shorter output. discover predicted 14.8M tok/week; gain measured 2.0M saved in 12 days (27.5%, ~1.2M/week, 12x lower), daily save% 36.7 -> 13. Truncates git log at 50. Keep on, no more work; rule: a tool's savings estimate is a prior, measure with its counter first"
cover: https://rustman.org/covers/rtk-bash-output-compressor.webp
---

# RTK: a Bash-output compressor for Claude Code, measured 12 days

## Definition

[RTK](https://github.com/rtk-ai/rtk) (`rtk-ai/rtk`, Apache-2.0 CLI) is one PreToolUse hook on `Bash`. Claude Code runs `git status`, the hook rewrites it to `rtk git status`, and the agent reads a shorter version of the output. No proxy, no account, nothing added to CLAUDE.md with `rtk init -g --hook-only`. Failing tests stay in the output, the exit code is untouched, and `rtk bypass <cmd>` returns the raw output. Installed here on 2026-12-07; undo with `rtk init -g --uninstall`.

## Rule

Keep it on. It is cheap and harmless, and it is not worth more work: do not tune filters or chase its savings. The quota levers that matter more are fresh sessions, long work delegated to worker worktrees, and trimming what every session loads (skills, MCP server instructions, memory files; see [[claude-5-5-effort-and-cost]]).

A tool's own savings estimate is a prior, not a result. Run its counter for a week before quoting a number.

## Numbers

Measured 2026-12-18 on one Mac.

| What | Value |
|------|-------|
| `rtk discover` estimate, 7 days | ~14.8M output tokens compressible (3,001 sessions, 123,448 Bash calls, 39,088 compressible) |
| Biggest estimated sources | `grep -n` ~5.0M, `cat -n` ~4.0M, `git log` ~2.4M, `ls -la` ~1.2M |
| `rtk gain`, 12 days (07-18 Dec) | 31,260 commands, 7.1M in, 5.2M out, 2.0M saved (27.5%) |
| Real rate | ~1.2M tokens a week, about 12x below the estimate |
| Daily saving share | 36.7% at the start, 24% on 17 Dec, 13% on 18 Dec; `grep` is most of it |

For scale: one long orchestrator session held 245k tokens of messages, and RTK saves about 200k a day across all sessions together. The estimate counted every compressible result at full size; the counter counts what the hook actually rewrote, and sessions adapted (fewer raw `cat`, `ls -la`).

## Exceptions

- Truncation can hide facts. `git log` was cut at 50 commits (`[rtk] capped at 50 commits`) and other outputs show `+1 hidden`. An agent does not always notice that output is partial; when a count or completeness matters, use `rtk bypass`.
- A piped or redirected `git diff` is not rewritten, so patches and `git diff | swarm second-opinion` stay exact. A plain `git diff` shown to the agent is reformatted with a stat header.
- RTK answers `allow` on rewritten commands. A guard on `Bash` must judge the command inside the `rtk` wrapper (`rtk git push -f`); ours was fixed on 2026-12-07, and Claude Code takes the stricter of the two decisions.

## Learned from

The 2026-12-07 install and its 2026-12-18 review. Alternatives that compress tool output through a proxy or a sandboxed MCP tool (Headroom, Caveman, Context Mode) are compared in [[context-engineering]]; RTK was chosen because it stays inside `Bash`, so every guard and sensor still sees each command. Where the hook sits among Claude Code's extension points: [[claude-code-anatomy]]. The wider system: [[agent-harness]].
