---
type: concept
title: "Every task is a loop: what two months of my agent work say about autoresearch"
description: "I measured 98 repos and 6,171 Claude Code sessions to see how my work actually runs. On 10 December only three places ran as a real loop with a fixed evaluator. What happened to the Life2Film loop two weeks later, and what changes when every multi-attempt task gets a metric, a fixed evaluator, a ledger and an entropy budget."
created: 2026-12-10
updated: 2026-12-24
tags: [agents, autoresearch, evaluation, harness, methodology, registry, claude-code, entropy]
course_module: 3
course_order: 1
publish: true
feed: true
cover_number: "34%"
cover_label: "of code sessions measured before and after"
learned_from: "session 10.12.2026: two research passes over git (98 repos, 13,085 commits since 10 Oct) and transcripts (6,171 sessions, 10 Nov-9 Dec); _work/rinat/autoresearch/{projects,sessions}.md"
index_line: "Autoresearch applied to everyday dev work, measured Dec 2026: 98 repos, 13k commits (87% agent), 6,171 sessions. Real loops only in 3 places (life2film feedback loop: its paid-rate jump 3%→17% did not hold, 0 of 18 on 23 Dec; analytics loop; discovery-lab verifiers); 34% of code sessions measured before+after, 48% after only; Stop gate 668 of 1,027 blocks = no evaluator exists; 63% of human sessions compact; /goal is the de facto loop driver; solo:plan 4 calls, build 2. Registry items never close: ep 982 open, median 40 d. The fix: metric + fixed evaluator + ledger + entropy budget per multi-attempt task, the plan as a live self-closing registry topic, the roadmap derived from the loss. Follow-up 24 Dec: predictions 39 hit / 27 miss / 7 unknown in 30 d, loss terms redefined 20 Dec, 3 Life2Film ship loops merged into 1"
cover: https://rustman.org/covers/every-task-is-a-loop.webp
---

# Every task is a loop

## Definition

Karpathy's autoresearch gives an agent one fixed scorer and lets it run: change, score, keep the
change if the number improved, revert if not, log, repeat. Rinat Abdullin's executable specs do
the same for behaviour. The idea here: any piece of my development work that will take more than
one attempt should run that way. One metric, an evaluator committed before the first change, a
baseline, guards, a ledger where every attempt is kept or reverted by the number. And a second
number next to the metric: the entropy budget of the change (net lines, new files, new
dependencies), so evolution does not buy itself with mess.

```mermaid
flowchart LR
  E["evaluator + baseline<br/>(committed first)"] --> H[hypothesis]
  H --> C[smallest change]
  C --> M["run evaluator + guards<br/>+ entropy budget"]
  M -->|moved, green| K[keep: commit + ledger line]
  M -->|flat or red| R[revert + ledger line]
  K --> H
  R --> H
```

## What two months of data said

Two passes on 10 December 2026: git across 98 repos (13,085 commits since 10 October, 87% with
an agent trailer) and 6,171 Claude Code transcripts (10 November to 9 December; 213 sessions with
me in them, 191 scheduled, the rest headless).

| Finding | Number |
|---|---|
| Repos with a loop that code actually runs | 3 (life2film's feedback loop, the analytics loop, discovery-lab's verifiers) |
| What those moved | Life2Film's store funnel (the paid-rate jump did not hold, see the follow-up); two math results that led their boards for a while |
| Code sessions that measured before and after | 34%; after only 48%; never 14% (n = 147) |
| Stop-gate blocks that meant "nothing was verified" | 668 of 1,027: no evaluator existed, not a red one |
| Human sessions that compact | 63%; every one over 100 messages |
| The planned entry points | `solo:plan` 4 calls, `solo:build` 2, of 1,105 skill calls; `/goal` typed 37 times |
| My corrections, by theme | "too much" 116, "wrong direction" 107, "not verified" 13 |
| The one product loop's evaluator | edited 6 times in 3 weeks; one drop in its loss lines up with a redefinition |
| Registry items left open | client profile 982 (median age 40 days, 508 older than a month, 240 with no next step); mine 202 |
| A hand-written roadmap | 312 open tasks, 77 done, untouched for 3 months while the loop shipped daily |

So the loops that existed moved numbers, though not every move held. Elsewhere the work ran on claims and free-text goals, the
state lived in a context that got compacted, plans were written once and never closed, and even
the good loop kept moving its own ruler.

## Rules

1. **Loop when there will be a second attempt.** A one-off fix or a copy change does not need it.
2. **Evaluator before code.** The first commit of a loop is the evaluator and the baseline, nothing
   else. It never changes in the same commit as a change it judges; a change to it is its own
   commit with its reason, and the baseline is measured again.
3. **Keep or revert by the number**, with the guards green, and write the line either way. A
   reverted attempt is data.
4. **Entropy budget beside the metric.** Net lines, files and dependencies from git, on every
   ledger line. "Too much" was my most common correction; a number shown before I say it is cheaper.
5. **The plan is live.** A session's plan is a registry topic whose items it adds, re-plans and
   closes as it goes. Events go to the log, tasks go to items, and an item the session touched is
   handed back to it at the end of the turn until it is done or says whom it waits on.
6. **State outlives the context.** After a compaction the active ledger's last lines come back
   into the context by a hook.
7. **The roadmap is derived.** Loss terms ranked by weight, the open bets under each with their
   predictions, the debts. A list computed from the loss and the ledger cannot go stale.
8. **The loop improves the loop, on a schedule.** Changes to an evaluator or to the loop itself
   wait for a weekly turn; daily turns spend their change on the product.

## First turns, same night

- **The derived roadmap** (terms by share of the loss, the bets under each) showed the 4th-largest
  term holding 12 open bets while the 3rd, 5th and 6th held none. The loop had been picking by
  habit. Retention, the 3rd, got its own run the same hour.
- **A reverted harness experiment.** Shelving 24 unused skills moved the preamble by 43 tokens out
  of 67,900: noise. Reverted and logged; the meter itself became the median of three runs first.
- **A gate that blocked on prose** got its evaluator: the knowledge-base repo now declares its own
  check (frontmatter, links, catalog drift; 0.35 s), proven by a page built to fail.

## Follow-up, 24 December

| What I expected to hold | What happened by 23-24 December |
|---|---|
| Paid rate 3% → 17% | 1 of 17 on 20 Dec, then 0 of 14, 0 of 16 and 0 of 18 on 21-23 Dec, against a 12% target. Samples this small could not carry the 17% either |
| The loop's predictions | 30 days to 23 Dec: 39 hit, 27 missed, 7 unknown |
| The ruler stays put | Loss terms redefined again on 20 Dec (conversions now count only people from the previous step). The same hour read 6.104 by the old code and 6.277 by the new, so the history has a step in it |
| Keep or revert by the number | Slow metrics break it: a retitle read as a miss (clicks 40 to 4 while impressions fell from 1,712 to 250, the page back only with the 18 Dec recrawl) was kept, because a revert would restart the clock |
| More loops | 11 loop briefs name an evaluator, 3 of them since merged and disabled, so at most 8 active (I did not check that each one runs unchanged) |
| Every loop lives on | The retention run was a one-off: it merged its change (a return reminder) on 10 Dec, and its prediction is read on 31 Dec. On 20 Dec three Life2Film loops (marketing, channel, holiday) became one "ship one thing" loop. The general run loop went from every 2 hours to daily on 22 Dec |

What I take from it: a loop keeps the record of being wrong, which is the part that worked. And
the ruler still moved: read the loss history across 20 Dec as a step.

## Exceptions

UI layout, exploratory spikes and copy have no honest number; they ship on review. A metric too
slow to read in a session (store data, search impressions) gets a read-by date instead of a
keep/revert decision, and the next turn closes it.

## Where it lives now

- [[self-improving-harness]]: the loops of the harness itself, including the weekly preamble
  experiment (tokens before the first word: 67.2k, of which MCP servers 15.9k).
- [[evaluator-first]]: why the evaluator decides between a record and an overfit.
- [[rent-the-harness-own-the-memory]]: what I took from Rinat Abdullin's posts.
- [[agent-stack]]: how the registry, the brain, solograph and swarm join, and the one queue of asks.
