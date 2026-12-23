---
type: catalog
title: "How I run coding agents now: the harness and workflow practices I use today"
description: "One instruction for anyone who works with coding agents: the files, loops and rules that make agent work measurable, self-improving and cheap to supervise, each with the command to start and the number that says it works."
created: 2026-12-11
updated: 2026-12-24
expires: 2027-03-11
tags: [harness, agents, autoresearch, memory, methodology, workflow, claude-code, catalog]
course_module: 1
course_order: 1
publish: true
cover_number: "47 of 55"
cover_label: "attempts that moved their number in the first 24-hour run"
index_line: "LIVING page, rewritten in place (review by expires): THE single instruction for building an agent harness + workflow, superseding scattered pages. 10 blocks in order: program files + one CLAUDE.md layer; sensors + Stop gate (11/24 planted defects); registry topic=ball+next, self-closing items (--next required, 21-day nudge, 45-day drop); one memory layer any harness plugs into (Rinat: rent the harness, own the memory); every multi-attempt task a loop (metric, fixed evaluator, ledger, keep/revert, Karpathy); autonomous run in fresh sessions (precheck, 45-min goal ticks, ideas.jsonl self-improvement; hourly in the trial, daily since 22 Dec; first 22 ticks: 55 attempts, 47 improved, ~0.3% of a week per tick); END.md last act + tab cleanup; outcomes before output (one analytics pass a day); nightly Dream (session fan-out on Haiku; Sunday full pass: memory, methodology) + weekly retro (corrections per 100 msgs, preamble tokens); entropy down; human attention is the bottleneck (max 5 waiting, one morning digest). Start in one afternoon: program + ledger + cron. Retired: evolve log, separate mirror, long single sessions, plans written once, pings per event"
learned_from: "every-task-is-a-loop, rent-the-harness-own-the-memory, self-improving-harness, run-24h ledger 10-11 Dec 2026"
cover: https://rustman.org/covers/agent-practices-now.webp
---

# How I run coding agents now

**Who this is for:** anyone who already works with a coding agent (Claude Code, Codex, any other)
and wants it to do more work with less supervision. **What it is:** the one page that says what to
build and in which order. The deep pages it links hold the measurements; this page holds the method,
and it is kept current by the same loops it describes. Rewritten in place: a practice we drop moves
to "Evolution" with the date and the reason, so this page never needs an archive. Tools are on
[[agent-stack-now]], models on [[cloud-models-now]].

The three ideas underneath:

- **Rent the harness, own the memory** (Rinat Abdullin): models and agent shells improve monthly and
  get swapped; your programs, memory and tools are what lasts. Build those so any harness plugs in.
- **Every task that takes more than one attempt is a loop** (Karpathy's autoresearch): a metric, an
  evaluator you do not change during the run, a ledger, and keep or revert by the number.
- **Entropy goes down, never up:** every pass leaves the system simpler or equal. A new rule, file or
  command names what it replaces.

```mermaid
flowchart LR
    P[/"📄 Program files<br/>versioned prompts"/]
    T{{"⏱ Tick<br/>fresh session, 45 min"}}:::key
    L[("📒 Ledger<br/>before · after · kept")]:::store
    R[("📋 Registry<br/>ball + next")]:::store
    M[("🧠 Memory<br/>capture · search")]:::store
    I["💡 ideas.jsonl<br/>one program edit"]
    D(["🌙 Nightly Dream"])
    H(["☕ Morning digest"]):::human
    P --> T
    T --> L & R & M
    L --> I -. next tick .-> P
    M <--> D
    L --> H
```

## Current practices, in the order to add them

### 1. Program files and one context layer

**What:** every recurring job is a markdown program in git (`automations/<job>.md`); the scheduler's
prompt is one line: "read this file and run it whole". One `CLAUDE.md` per layer (user, workspace,
project), each a map, not an encyclopedia.

**Start:** move the longest prompt you paste by hand into a file; point the cron at it.

**Works when:** the prompt in the scheduler never changes, only the file does, and the preamble (tokens
before your first word) falls. We measured 82k median, cut to ~67k by moving rules that matter only
for some files into path-scoped rules and by stripping tool servers from headless runs (3.6k a run).
See [[context-engineering]], [[rent-the-harness-own-the-memory]].

**How I do it:** every scheduled job is an Orca automation whose prompt points at a program in
`harness/automations/` (a check fails when a method lives only in the prompt); skills come from the
[[project-solo-factory]] plugin, symlinked to its repo so an edit is live next session. Preamble levers
and headless flags: see "Official docs" below.

### 2. Sensors and a Stop gate

**What:** a syntax check on every edit (under a second) and an end-of-turn gate that runs lint, types
and tests and does not let the turn end while red. An agent mistake is fixed in the harness at the
lowest layer that holds it: test, then hook, then path rule, then skill, then one CLAUDE.md line.

**Start:** a Stop hook that runs `make check` (or the project's equivalent) and blocks on red.

**Works when:** a planted defect is caught. Ours caught 11 of 24, so green means "passed", not
"correct"; an agent writing to its own evaluator is reported. See [[agent-mistake-fix-harness]],
[[self-improving-harness]], [[harness-engineering-summary]].

**How I do it:** Claude Code hooks ([hooks docs](https://code.claude.com/docs/en/hooks)): a syntax
sensor on edit, the Stop gate runs the project's `.solo-verify`, a Stop hook hands each of my
corrections to the agent as a lesson (wiki-learn, [[wiki-feedback-loop]]), and a guard refuses
irreversible commands.

### 3. A registry with whose move it is

**What:** one file per open topic: items, `ball` (whose move: agent, human, someone else) and `next`
(one imperative line). A standup orders them. Items must close themselves: an item cannot be created
without `--next`, events go to a log, an item untouched for 21 days becomes one batched question to
the human, and his own items drop after 45 days.

**Start:** a JSON or YAML file per topic plus a `standup` command that lists `ball=human` first.

**Works when:** open items stop piling up. Before the self-closing rules a client registry had 982 open
items with a median age of 40 days; a 24-hour run took our stale list from 82 to 40. See
[[harness-registry]], [[every-task-is-a-loop]].

**How I do it:** harness-core, a Python core with the `solo` CLI (`solo task item <topic> "..." --next
"..."`, `solo standup`, `solo task stale --json`); a SessionStart hook puts the brief into every
session. The registry refuses a near-duplicate item and an item written in another language than English.

### 4. One memory layer any harness plugs into

**What:** decisions, findings and handoffs go into a shared memory with search, not into the chat:
a `capture` (one subject per note, append-only) and a search over notes, wiki and past sessions.
A session starts by asking the memory, not by re-deriving. Captures are immutable; the wiki is the
compiled layer and cites the capture.

**Start:** an inbox folder of markdown notes with frontmatter plus a full-text index (SQLite FTS5 is
enough; no embeddings needed). Expose `search`, `capture` and a `start` map to every agent shell.

**Works when:** other sessions read what one wrote. Ours: captures were written in 49% of sessions,
the map tool read in 3%, so reads are the number to raise. Rinat swapped Claude for ChatGPT mid-task
when one refused: the memory did not care. See [[company-brain]], [[project-solograph]],
[[wiki-feedback-loop]].

**How I do it:** [[project-solograph]], one Rust binary over SQLite FTS5 (notes, wiki, every past
session, symbols across all repos) served as MCP tools and CLI commands; `capture` writes the brain's
inbox, `brain_start` is the map ([[company-brain]]). Codex and other shells reach the same memory, so
swapping the model does not lose it.

### 5. Every multi-attempt task is a loop

**What:** before the first change, name the metric, the evaluator command (fixed for the run) and the
ledger; measure the baseline. Each attempt is kept or reverted by the number, with its net lines
beside it. The plan is a registry topic whose items the session adds, re-`next`s and closes as it
goes, not a document written once.

**Start:** `ledger.jsonl` with `{"at","item","evaluator","before","after","improved","net_lines","kept","sha"}`.

**Works when:** a ledger line exists for every attempt. Over two months only 34% of our code sessions
measured both before and after; 668 of 1,027 Stop-gate blocks were "no evaluator exists". Exact
evaluators give records, leaky ones give convincing garbage. See [[every-task-is-a-loop]],
[[evaluator-first]], [[tdd-inside-the-agent-loop]].

**How I do it:** the rule lives in the solo-factory principle `autoresearch-loop.md`; Life2Film's
feedback loop (a loss built from installs, retention and failures; every change is a bet with a read
date) is the reference implementation. A batch of test-gated tasks can go to [[project-swarm]], whose
gate, not the worker, decides what merges.

### 6. The autonomous run: fresh sessions, one goal per tick

**What:** a scheduler starts a fresh session on a fixed schedule on one program (`run.md`); the session reads
the queue and the ledger tail, works up to 45 minutes toward one goal (one kept attempt that moved the
item's number), writes the ledger, and touches a `.tick-done` marker.  Two lanes alternate (product, then harness) so no lane starves.

**The run improves itself:** each tick appends `{"tick","slowed_by","change"}` to `ideas.jsonl`; the
next tick puts that change to an outside critic (another model family, reading the repo) and commits it only on its go, recording `applied` with the sha.
Never through this route: the precheck, the budget cap, an item's evaluator, past ledger lines.

**Guards in the precheck:** an end time, a weekly usage cap, and "previous tick has not
finished" (no `.tick-done` since the last go).

**Start:** `run.md`, `ledger.jsonl`, and a cron or Orca automation with the precheck.

**Works when:** the share of ticks that reached their goal holds or rises. First 24-hour trial,
10-11 Dec 2026: 22 ticks, 55 attempts, 47 improved their number, 52 kept, 29 program ideas, about
0.3% of a weekly subscription per tick.

**How I do it:** an Orca automation on the Mac (`harness/automations/run.md`, precheck `run-precheck`):
hourly in the 24-hour trial, then every 2 hours, and once a day at 12:05 since 22 Dec 2026. Any other recurring loop is made by one command, `new-loop <name>`,
which writes its brief (goal, metric, evaluator, scope, stop) on the same program; a long parallel task gets its own Orca worktree. A small always-on
container at home still runs a research queue and public watchers beside it
([[agent-harness-and-always-on-gnome]]). Codex (GPT-6.3 Astra, a separate subscription) has been the default worker for whole
tasks since 22 Dec 2026, see [[agent-stack-now]].

### 7. Last act: END.md, and closing the tabs

**What:** every scheduled job ends the same way: each thing that waits on the human becomes a registry
item with `ball=human` and his one action; one line goes to `runs/<job>/ledger.jsonl`
(`blocked`, `found`, `changed`), even when nothing happened. A cleanup closes the tabs of finished
runs (keep the newest 2 of an autonomous run, 1 of other jobs), saving each tab's last screen first as a
fallback for a run that died before its last act.

**Start:** one `END.md` file and one sentence appended to every job's prompt pointing at it.

A scheduled run never asks a question in its own tab, where nobody is and the run blocks. Each decision
becomes a card (director flag plus a bot message), and the orchestrator chat asks the queued cards as one
short form when he is there.

**Works when:** nothing the human needs lives only on a screen, and he never clears tabs by hand.

**How I do it:** `harness/automations/END.md`, pointed at by every enabled Orca automation; `run-tidy`
(called from the loops' precheck before a tick) closes finished tabs through the Orca CLI and copies each
tab's last 300 lines to `runs/closed-tabs/` first.

### 8. Outcomes before output

**What:** code numbers (lines, seconds, stale counts) are proxies. A tick reads the product bets whose
deadline passed before starting new work; once a day the run makes an analytics pass, started from a script that lists every
move over 20% and matched against a file of known traffic shapes (bots, a moved source) before any explanation: the last 24 hours
against the same weekday a week ago, per product loss term, and a check that the run's own deploys
show up in the events. A move over 20% with n of at least 20 becomes an item with its evidence.
What an API reaches (store pages, in-app events, own video channels) the agent changes itself as a
bet; money and new accounts stay human.

**Works when:** moves get explained. The first analytics pass found 22 moves and explained 21.

**How I do it:** [[superduper-analytics]], our own cookieless analytics on Cloudflare (PostHog
dropped), plus store reports through `asc`; a daily analytics loop keeps the bets
(`hypotheses.jsonl`, read in a session through solograph `hypotheses`), and the analytics-dig skill
is the recipe the pass follows.

### 9. Nightly Dream and weekly retro

**Dream** turns sessions into memory every night and, once a week, checks what memory claims:

- *Pass 0, new insights (every night):* one cheap-model subagent per interactive session since a cursor (at most 60).
  Each returns only durable items with the session id and the person's exact words: decisions with
  reasons, corrections, project facts, failed approaches with why. An organizer drops what memory
  already holds; a contradiction keeps both sides marked `CONFLICT`. The cursor moves only when every
  session in the window was covered. Taken from Anthropic's dreaming cookbook (about $8 for 50 long
  sessions there).
- *Pass 1, verify memory (Sunday):* each note against its sources; certain fixes applied after a backup,
  merges and CLAUDE.md edits stay proposals.
- *Pass 2, methodology (Sunday):* a document practice contradicts gets `status: superseded` with "practice
  now: ...". The living pages and the course belong to a separate daily wiki loop; Dream only files an
  item when a program changed.

**Retro** measures the harness: corrections per 100 messages (ours fell 7.2 to 6.3), preamble tokens,
the improve queue (it must not grow week over week), and one autoresearch experiment on the preamble
(keep only if it falls by 1k or more).

See [[agent-workflows-verify-dream-limits]], [[self-improving-harness]].

**How I do it:** two Orca automations, each a program file: `dream.md` daily at 05:00 (the full run on
Sunday) and `retro.md` on Sunday at 19:00. Dream runs the `solo:dream` workflow and writes `harness/mirror/dream-<date>.md`, the retro
measures with `harness/bin/preamble --quick` and drains `solo improve`. A personal weekly mirror,
separate from both, carries energy and rhythm.

### 10. Entropy down, and the human's attention as the bottleneck

**Entropy rules:** one fact, one place (a value lives in one file, copies are checked); one name per
thing; schema before code; simplify before adding; one tool per job across all products; a moved
path or renamed term is fixed everywhere in the same pass. Limits: a function over 150 lines or a
module over 1,000 is split; a plan over 15 tasks becomes tracks. Drift to watch: scheduling instead
of doing, bullets instead of code, asking when the answer is obvious, one fix becoming a refactor.

**Attention:** agents now build faster than a person can review (Rinat: work piles up after it is
built, not before). So: at most 5 open items from a run wait on the human; at 5 the run finishes the
reversible part and works on its own items; each item on him carries a default and expires in 7 days.
One board replaces per-event pings: every loop in one line, then his decisions. A loop's trust
(propose, act-and-report, act-silently) rises after 14 days without a correction and drops at one.

**How I do it:** the entropy rules sit in my global CLAUDE.md and the run program checks them per
tick (net lines beside every ledger line); the board is `harness/bin/director`, sent once a morning by my own Telegram bot.

## Start in one afternoon

1. **`run.md`**: the queue to read, one goal per tick, the ledger line, and "append one
   program change to `ideas.jsonl`, apply the previous one first".
2. **`ledger.jsonl`**: empty file; the first tick writes the baseline.
3. **A scheduler**: hourly, fresh session, a precheck with an end time and a usage cap.

Everything else on this page grew out of what the ticks proposed. Add a block when a ledger line shows
the need, not before.

## Evolution: what we tried, dropped, and what replaced it

One place for the history of this page: a practice we drop moves here with the date and the reason.
Dates are commits or the "Replaced" rows of the other `*-now` pages.

| Date | Was | Now | Why |
|---|---|---|---|
| 2026-02 | solograph as a code graph (FalkorDB, Cypher) plus embeddings over notes | (see 2026-10-26, 2026-10-27) | the first memory, built 7-8 Feb |
| 2026-10-26 | vector search over notes and sessions | BM25 over SQLite FTS5, with RU/EN aliases | the vector index found 0 of 39 known sessions in its top 5; FTS5 found 32 |
| 2026-10-26 | PostHog | own cookieless analytics ([[superduper-analytics]]) | our own stack became the default (commit of 26 Oct) |
| 2026-10-27 | call graph in solograph (781k edges) | Grep inside a repo, solograph's symbol index across repos | agents asked it nothing structural in four months: 5 calls |
| 2026-11-23 | self-hosted SearXNG as the primary web search | built-in WebSearch, SearXNG for engine-specific queries | owner's call; SearXNG kept where it is better |
| 2026-12-06 | the STREAM decision prompt and four principle files nobody re-read | one principles card, each rule with its check | the files were unread; a card is read weekly |
| 2026-12-09 | a cross-project evolution log of defects | the improve queue, drained weekly by the retro; per-run ledgers | it logged the same defect 4-7 times and was not written after April |
| 2026-12-09 | Dream's third pass on energy and rhythm | the personal weekly mirror | Dream stays about memory and method |
| 2026-12-10 | long single sessions ("work 10 hours") | hourly fresh sessions on one program (Orca automations) | 63% of human sessions compacted and lost the thread |
| 2026-12-10 | plans written once as documents | a registry topic that closes itself (`--next` required, 21-day nudge, 45-day drop) | items opened and never closed: 982 open, median 40 days |
| 2026-12-10 | one 25-minute attempt per tick | 45-minute ticks with a goal that a number moves | ticks ended early without moving anything |
| 2026-12-10 | a ping per event, results only on the agent's screen | END.md (registry + one jsonl line), one morning digest, at most 5 items waiting | the human had become the queue; closed tabs lost findings |
| 2026-12-22 | the autonomous run every 2 hours | once a day, with the analytics pass on that tick | schedule change in `run.md` |
| 2026-12-22 | Dream once a week, Sunday 18:00 | nightly at 05:00, the full run on Sunday | owner's call: dream at night, start the day fresh |
| 2026-12-20 | a scheduled run asks its questions as a form in its own tab | a card; the orchestrator chat asks the queued cards | nobody is at that tab, so the run blocked and was marked failed |
| 2026-12-11 | wiki pages that restated the harness rules | this page; deep pages keep the measurements | readers met two versions |

## Official docs this is built on

| Source | What we took from it |
|---|---|
| [Claude Managed Agents: Dreams](https://platform.claude.com/docs/en/managed-agents/dreams) | a dream reads a memory store plus up to 100 sessions and writes a new, reorganized store; we kept the method, not the API |
| [Dreaming cookbook](https://platform.claude.com/cookbook/managed-agents-cma-dreaming-with-a-dynamic-workflow) | Dream Pass 0: one cheap-model analyzer per session, one organizer, contradictions kept on both sides, a run that fails if a transcript was missed |
| [Claude Code hooks](https://code.claude.com/docs/en/hooks) | SessionStart with `source=compact` reaches the model; PreCompact output only steers the summary; Stop hooks as the gate |
| [Claude Code environment variables](https://code.claude.com/docs/en/env-vars) | preamble levers: `CLAUDE_CODE_MAX_MCP_DESCRIPTION_LENGTH`, `CLAUDE_CODE_DISABLE_GIT_INSTRUCTIONS` |
| [Claude Code skills](https://code.claude.com/docs/en/skills) | `disableBundledSkills`, `skillListingMaxDescChars`: what the skills list costs before the first word |
| [Claude Code CLI reference](https://code.claude.com/docs/en/cli-reference) | headless runs: `--strict-mcp-config`, `--tools`, `--disallowedTools` (3.6k tokens saved a run without MCP servers) |
| [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | each session starts from a progress file, a feature list and git; the ledger and registry play those roles here |
| [Karpathy's autoresearch](https://github.com/karpathy/autoresearch) | a program file, a fixed time budget per experiment, keep or revert by one number, a results log |

## How this page is kept

- A daily wiki loop reconciles this page with the live programs: drift fixed, numbers updated, a
  dropped practice moved to "Evolution". Dream files an item for it when a program changed.
- A program change that changes the method updates this page in the same commit.
- `expires` is checked by `scripts/wiki_expiry.py --check`; red means rewrite in place, then move
  `updated` and `expires`.

## Learned from

The method was assembled over November-December 2026 from two months of measured agent work
([[every-task-is-a-loop]]), six months of Rinat Abdullin's channel ([[rent-the-harness-own-the-memory]]),
a self-improving-harness paper mapped onto our loops ([[self-improving-harness]]), and the first
24-hour autonomous run (10-11 Dec 2026: 21 of 23 hourly ticks moved their number, 56 of 60 attempts kept,
~0.33% of a laptop week per tick, so the permanent loop started at every 2 hours). How the pieces are wired in our own stack:
[[agent-stack]].
