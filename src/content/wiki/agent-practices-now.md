---
type: catalog
title: "How I run coding agents now: the harness and workflow practices I use today"
description: "One instruction for anyone who works with coding agents: the files, loops and rules that make agent work measurable, self-improving and cheap to supervise, each with the command to start and the number that says it works."
created: 2026-12-11
updated: 2026-12-11
expires: 2027-03-11
tags: [harness, agents, autoresearch, memory, methodology, workflow, claude-code, catalog]
course_module: 9
course_order: 1
publish: true
cover_number: "47 of 55"
cover_label: "attempts that moved their number in the first 24-hour run"
index_line: "LIVING page, rewritten in place (review by expires): THE single instruction for building an agent harness + workflow, superseding scattered pages. 10 blocks in order: program files + one CLAUDE.md layer; sensors + Stop gate (11/24 planted defects); registry topic=ball+next, self-closing items (--next required, 21-day nudge, 45-day drop); one memory layer any harness plugs into (Rinat: rent the harness, own the memory); every multi-attempt task a loop (metric, fixed evaluator, ledger, keep/revert, Karpathy); hourly fresh-session run (precheck, 45-min goal ticks, ideas.jsonl self-improvement; first 22 ticks: 55 attempts, 47 improved, ~0.3% of a week per tick); END.md last act + tab cleanup; outcomes before output (analytics pass every 4th tick); weekly Dream (session fan-out on Haiku, verify memory, methodology) + retro (corrections per 100 msgs, preamble tokens); entropy down; human attention is the bottleneck (max 5 waiting, one morning digest). Start in one afternoon: program + ledger + cron. Retired: evolve log, separate mirror, long single sessions, plans written once, pings per event"
learned_from: "every-task-is-a-loop, rent-the-harness-own-the-memory, self-improving-harness, run-24h ledger 10-11 Dec 2026"
cover: https://rustman.org/covers/agent-practices-now.webp
---

# How I run coding agents now

**Who this is for:** anyone who already works with a coding agent (Claude Code, Codex, any other)
and wants it to do more work with less supervision. **What it is:** the one page that says what to
build and in which order. The deep pages it links hold the measurements; this page holds the method,
and it is kept current by the same loops it describes. Rewritten in place: a practice we drop moves
to "Replaced" with the date and the reason, so this page never needs an archive. Tools are on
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
    P["Program files<br/>(versioned prompts)"] --> T["Tick: fresh session<br/>45 min, one goal"]
    T --> L["Ledger line<br/>before / after / kept"]
    T --> R["Registry<br/>ball + next"]
    T --> M["Memory layer<br/>capture, search"]
    L --> I["ideas.jsonl<br/>one program edit"]
    I --> P
    M --> D["Weekly Dream<br/>sessions to memory"]
    D --> M
    L --> H["Morning digest<br/>to the human"]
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

### 2. Sensors and a Stop gate

**What:** a syntax check on every edit (under a second) and an end-of-turn gate that runs lint, types
and tests and does not let the turn end while red. An agent mistake is fixed in the harness at the
lowest layer that holds it: test, then hook, then path rule, then skill, then one CLAUDE.md line.

**Start:** a Stop hook that runs `make check` (or the project's equivalent) and blocks on red.

**Works when:** a planted defect is caught. Ours caught 11 of 24, so green means "passed", not
"correct"; an agent writing to its own evaluator is reported. See [[agent-mistake-fix-harness]],
[[self-improving-harness]], [[harness-engineering-summary]].

### 3. A registry with whose move it is

**What:** one file per open topic: items, `ball` (whose move: agent, human, someone else) and `next`
(one imperative line). A standup orders them. Items must close themselves: an item cannot be created
without `--next`, events go to a log, an item untouched for 21 days becomes one batched question to
the human, and his own items drop after 45 days.

**Start:** a JSON or YAML file per topic plus a `standup` command that lists `ball=human` first.

**Works when:** open items stop piling up. Before the self-closing rules a client registry had 982 open
items with a median age of 40 days; a 24-hour run took our stale list from 82 to 40. See
[[harness-registry]], [[every-task-is-a-loop]].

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

### 6. The hourly run: fresh sessions, one goal per tick

**What:** a scheduler starts a fresh session every hour on one program (`run.md`); the session reads
the queue and the ledger tail, works up to 45 minutes toward one goal (one kept attempt that moved the
item's number), writes the ledger, and touches a `.tick-done` marker. No long context, nothing to
compact. Two lanes alternate (product, then harness) so no lane starves.

**The run improves itself:** each tick appends `{"tick","slowed_by","change"}` to `ideas.jsonl`; the
next tick applies that change to the program as its own commit and records `applied` with the sha.
Never through this route: the precheck, the budget cap, an item's evaluator, past ledger lines.

**Guards in the precheck:** an end time, a weekly usage cap (skip at 60%), and "previous tick has not
finished" (no `.tick-done` since the last go).

**Start:** `run.md`, `ledger.jsonl`, and a cron or Orca automation with the precheck.

**Works when:** the share of ticks that reached their goal holds or rises. First 24-hour trial,
10-11 Dec 2026: 22 ticks, 55 attempts, 47 improved their number, 52 kept, 29 program ideas, about
0.3% of a weekly subscription per tick.

### 7. Last act: END.md, and closing the tabs

**What:** every scheduled job ends the same way: each thing that waits on the human becomes a registry
item with `ball=human` and his one action; one line goes to `runs/automations/<job>.jsonl`
(`blocked`, `found`, `changed`), even when nothing happened. A cleanup closes the tabs of finished
runs (keep the newest 4 of the hourly run, 1 of other jobs), saving each tab's last screen first as a
fallback for a run that died before its last act.

**Start:** one `END.md` file and one sentence appended to every job's prompt pointing at it.

**Works when:** nothing the human needs lives only on a screen, and he never clears tabs by hand.

### 8. Outcomes before output

**What:** code numbers (lines, seconds, stale counts) are proxies. A tick reads the product bets whose
deadline passed before starting new work; every 4th tick is an analytics pass: the last 24 hours
against the same weekday a week ago, per product loss term, and a check that the run's own deploys
show up in the events. A move over 20% with n of at least 20 becomes an item with its evidence.
What an API reaches (store pages, in-app events, own video channels) the agent changes itself as a
bet; money and new accounts stay human.

**Works when:** moves get explained. The first analytics pass found 22 moves and explained 21.
See [[every-task-is-a-loop]].

### 9. Weekly Dream and weekly retro

**Dream** turns sessions into memory and checks what memory claims:

- *Pass 0, new insights:* one cheap-model subagent per interactive session since a cursor (at most 60).
  Each returns only durable items with the session id and the person's exact words: decisions with
  reasons, corrections, project facts, failed approaches with why. An organizer drops what memory
  already holds; a contradiction keeps both sides marked `CONFLICT`. The cursor moves only when every
  session in the window was covered. Taken from Anthropic's dreaming cookbook (about $8 for 50 long
  sessions there).
- *Pass 1, verify memory:* each note against its sources; certain fixes applied after a backup,
  merges and CLAUDE.md edits stay proposals.
- *Pass 2, methodology:* a document practice contradicts gets `status: superseded` with "practice
  now: ..."; this page, the other *-now pages and the course module on current practice are reconciled with the live programs.

**Retro** measures the harness: corrections per 100 messages (ours fell 7.2 to 6.3), preamble tokens,
the improve queue (it must not grow week over week), and one autoresearch experiment on the preamble
(keep only if it falls by 1k or more).

See [[agent-workflows-verify-dream-limits]], [[self-improving-harness]].

### 10. Entropy down, and the human's attention as the bottleneck

**Entropy rules:** one fact, one place (a value lives in one file, copies are checked); one name per
thing; schema before code; simplify before adding; one tool per job across all products; a moved
path or renamed term is fixed everywhere in the same pass. Limits: a function over 150 lines or a
module over 1,000 is split; a plan over 15 tasks becomes tracks. Drift to watch: scheduling instead
of doing, bullets instead of code, asking when the answer is obvious, one fix becoming a refactor.

**Attention:** agents now build faster than a person can review (Rinat: work piles up after it is
built, not before). So: at most 5 open items from a run wait on the human; at 5 the run finishes the
reversible part and works on its own items. One morning digest from the ledger replaces per-event
pings: what moved, which bets were read, and his open items with one action each.

## Start in one afternoon

1. **`run.md`**: the queue to read, one goal per tick, the ledger line to write, and "append one
   program change to `ideas.jsonl`, apply the previous one first".
2. **`ledger.jsonl`**: empty file; the first tick writes the baseline.
3. **A scheduler**: hourly, fresh session, a precheck with an end time and a usage cap.

Everything else on this page grew out of what the ticks proposed. Add a block when a ledger line shows
the need, not before.

## Replaced

| Replaced on | Practice | Why | Now |
|---|---|---|---|
| 2026-12-09 | A cross-project evolution log of defects | logged the same defect 4-7 times, nobody applied it; not written since April | the improve queue, drained weekly by the retro |
| 2026-12-10 | A separate weekly mirror loop | duplicated Dream's third pass | Dream; energy and rhythm stay in a personal review |
| 2026-12-10 | Long single sessions ("work 10 hours") | 63% of human sessions compact and lose the thread | hourly fresh sessions on one program |
| 2026-12-10 | Plans written once as documents | tasks opened and never closed | the plan is a registry topic that closes itself |
| 2026-12-10 | One 25-minute attempt per tick | finished early without moving anything | 45-minute ticks with a goal that a number moves |
| 2026-12-10 | Pings per event | the human became the queue | one morning digest, max 5 waiting |
| 2026-12-10 | Results only on the agent's screen | lost when tabs were closed | END.md: registry + jsonl line |
| 2026-12-11 | Pages that restated the rules | readers met two versions | this page; deep pages keep the measurements |

## How this page is kept

- Weekly, Dream's methodology pass reconciles this page with the live programs and the week's ledger
  and retro numbers: drift fixed, numbers updated, a dropped practice moved to "Replaced".
- A program change that changes the method updates this page in the same commit.
- `expires` is checked by `scripts/wiki_expiry.py --check`; red means rewrite in place, then move
  `updated` and `expires`.

## Learned from

The method was assembled over November-December 2026 from two months of measured agent work
([[every-task-is-a-loop]]), six months of Rinat Abdullin's channel ([[rent-the-harness-own-the-memory]]),
a self-improving-harness paper mapped onto our loops ([[self-improving-harness]]), and the first
24-hour autonomous run (10-11 Dec 2026). How the pieces are wired in our own stack:
[[agent-stack]].
