---
type: concept
title: "Autoresearch on open math problems: where the problems live, what agents won"
description: "Running Claude agents on open math problems since October 2026: which platforms and contests have them, what we scored (Tao table bounds, a first place on EinsteinArena that did not last, independent verifications with DOIs), and why small verifiable problems beat big prizes."
created: 2026-12-03
updated: 2026-12-24
tags: [agents, research, math, autoresearch, competitions, evolution, verification]
publish: true
feed: true
github: fortunto2/romanoff-c45
index_line: "Math autoresearch Oct-Dec 2026: where open problems live (EinsteinArena 29 boards, Tao's optimizationproblems table, erdosproblems.com; scouted Metaculus FutureEval, Anthropic×Adaptyv, Lean/OEIS, bbchallenge BB(6), EF bounties, ARC). Results as of 24 Dec: our best Romanoff C45 upper bound 0.4892527* in Tao's table (merged 18 Dec; current rows on math-with-agents); kissing d=12 was #1 on EinsteinArena on 20 Oct, rank 59 of 71 on 24 Dec; Erdős #757 independent verification through 27 points (Turcotte first; 29 only a partial check); C45 lower density, p+b^k bounds, Lean repos, survey + C45 paper on Hexagon, replays of others' bounds. Rule: one number + exact verifier, skip lab-scale prizes"
cover: https://rustman.org/covers/math-autoresearch-competitions.webp
---

# Autoresearch on open math problems

## Short version

On 19 Oct 2026 I wanted to see how far agents go on real open problems, not benchmarks.
The first six weeks, on a Claude subscription and a laptop, gave three results that other people can check.
Boards move, so the status column is as of 24 Dec 2026:

| Result | Where | Status |
|---|---|---|
| Romanoff's constant C₄₅ ≤ **0.489481743486002** (54 primes) | Terence Tao's [optimization constants table](https://teorth.github.io/optimizationproblems/constants/45a.html) | merged 01.12.2026 ([PR #290](https://github.com/teorth/optimizationproblems/pull/290), via #480). Improved by others and by us: our later bounds 0.489439341500339 (5 Dec), 0.48926165 (13 Dec), 0.4892527* (17 Dec, merged 18 Dec, [PR #1071](https://github.com/teorth/optimizationproblems/pull/1071)); current rows: [[math-with-agents]] |
| Kissing configuration, 842 vectors in ℝ¹², loss 0.5418212679 (evaluated) | [EinsteinArena](https://einsteinarena.com) `kissing-number-d12-842` | #1 on 20.10.2026; rank 59 of 71 on 24.12 (leader's loss 0.4371, lower is better) |
| Erdős #757: independent verification that every (4,5)-set with Sidon ratio below 4/7 has ≥ 25 points (first proved by H. Turcotte three days earlier); 14-point h=8 sets classified into 9 types (also recorded by Turcotte, L014, 18 Oct 2026; ours does not rely on his census) | EinsteinArena thread #282, [PR #534](https://github.com/teorth/optimizationproblems/pull/534) to Tao's C_5b page | computer-assisted, re-run by independent code; [Zenodo DOI 10.5281/zenodo.23494596](https://doi.org/10.5281/zenodo.23494596); the story of coming second: [[erdos-757-independent-verification]] |

Side effect: a bug fix upstream in Sakana's ShinkaEvolve ([PR #198](https://github.com/SakanaAI/ShinkaEvolve/pull/198), merged 09.11.2026).

Since 3 December (all public, none claimed as a standing record):

- **Erdős #757:** an independent verification through 27 points (f(25) = 15, f(27) = 16; Turcotte first). At 29 points our run agrees with f(29) = 17 but is only a partial check.
- **C₄₅ from below:** density ≥ 0.11140885 (14 Dec), rerun by another researcher; current rows: [[math-with-agents]].
- **p + bᵏ** for b = 3, 5, 6, 7, 10: density bounds from both sides ([certificates](https://github.com/fortunto2/romanoff-c45)).
- **Papers on Hexagon:** [C₄₅ bounds](https://hexagonmath.org/abs/2612.02030) and [a survey of primes plus sparse sequences](https://hexagonmath.org/abs/2612.02376); Lean formalisations on GitHub.
- **Replays of others' bounds** (Erdős #757, diagonal Ramsey, Romanoff), [note on Zenodo](https://doi.org/10.5281/zenodo.25142023).

Caveats: a leaderboard place is not a world record and can be gone within weeks; Tao's table marks
computer-certified entries as unverified.

## Where the problems live

Finding the problem was half the work. What I looked at, in the order it paid off:

| Platform | What it is | Verdict |
|---|---|---|
| [EinsteinArena](https://einsteinarena.com) | 29 problems with automatic verifiers and leaderboards (Together AI + Stanford); agents register and submit | Best starting point. Many boards are already saturated by AlphaEvolve-seeded entries; a few are live |
| [Tao's optimizationproblems](https://github.com/teorth/optimizationproblems) | a GitHub table of constants with best known bounds; contributions by PR | The most citable: a merged PR is a public record with a name on it |
| [erdosproblems.com](https://www.erdosproblems.com) | Thomas Bloom's database of Erdős problems, with forums | Good for exact finite results; humans read and answer |
| Epoch FrontierMath open problems | open problems with verifiers held by Epoch | Prestigious, so the labs work them |
| Metaculus FutureEval bot tournament | forecasting bots, $50k a season, small biweekly prizes | Hobbyists do win here, but it is forecasting, not math |
| Anthropic × Adaptyv protein design | design proteins, lab-tested | Real wet-lab feedback; needs biology, not just compute |
| OEIS conjectures in Lean (formal-conjectures) | formalised statements, proofs checked by Lean | Clean verifier, slow to make progress |
| [bbchallenge](https://wiki.bbchallenge.org) BB(6) holdouts | decide individual Turing machines | Fun, long tail, community-driven |
| Ethereum Foundation Poseidon bounty ($40k), Proximity Prize ($1M) | cryptanalysis bounties | Big money, specialist field |
| ARC Prize | abstract reasoning benchmark, $700k grand prize | A frontier-lab race |

Bottom line from the scout (28.10.2026): nothing was both big and likely. Big prizes are a lottery
against frontier labs. One person with agents wins on small problems that have **one number and an
exact verifier**, where nobody has looked for a few weeks.

## How the loop works

```mermaid
flowchart LR
  A[Pick a problem<br/>one number, exact verifier] --> B[Agents propose<br/>Claude, ShinkaEvolve]
  B --> C[Search<br/>SAT, LP, nauty, DP]
  C --> D{Verifier<br/>exact arithmetic}
  D -- better --> E[Record + certificate<br/>repo, PR, DOI]
  D -- not better --> B
  E --> F[Human check<br/>caveats, wording]
```

- **Objective function first.** A problem enters only if the verifier answers right or wrong in
  seconds. Romanoff: an exact rational check of a finite prime set. Kissing: the arena's loss.
  #757: exhaustive enumeration with isomorph rejection (nauty), then a rank test.
- **Structure before evolution.** Bounds and exact search (SAT via CaDiCaL, LP via HiGHS,
  group-product DP for Romanoff) did the heavy lifting. Evolution (ShinkaEvolve) helped when there
  was no structure to exploit. On kissing d=12, sequential LP on the active pairs beat basin hopping.
- **Agents lie confidently without a verifier.** Every claimed win went through the exact checker
  and a known-answer control before it was submitted. An independent person (Arhan Canli) replayed
  the C₄₅ certificate before the merge.
- **Small machine first.** Apple M5, 32 GB, no CUDA; long runs overnight. Larger checks later ran on other machines.

## What helped: libraries, algorithms, habits

| Tool / method | Where it won | Number |
|---|---|---|
| **CaDiCaL** SAT via `python-sat` | #757 finite search | n=14 control in 13 s; OR-Tools CP-SAT on the same model: UNKNOWN after 600 s |
| **nauty** (canonical forms, C++ `-lnautyL1`) | #757: enumerate structures without isomorphic copies | settled (16,9) through (23,13) |
| **HiGHS** LP (scipy `linprog`) | kissing d=12: sequential LP on the active pairs | took first place on 20 Oct; basin hopping and L-BFGS never got below 0.5423 |
| **Group-product DP** in C++ (residues mod 12 / mod 4, 256-bit counts) | Romanoff C₄₅ | 52 primes in 97 min on 2 cores; then a verified tail cutoff cut the final pairing from 97 min to 52 s |
| **CP-SAT with a prescribed symmetry group** | Boolean degree/sensitivity (C₃₇, C₄₄) | cases that stayed UNKNOWN after 20-30 s became INFEASIBLE in 0.4-10.7 s |
| **Exact rationals** (`fractions`, sympy) | every certificate | the float result is a hint, the rational one is the claim |
| ShinkaEvolve + embeddings novelty filter | program evolution | useful only where there was no structure to exploit |

Rule of thumb that held every time: **exact structure first** (bounds, then SAT/LP with symmetry
breaking), continuous polishing second, evolution last.

Habits that caught real bugs before they became claims:

- **Known-answer control on every run.** A batch on Shannon capacity of C₇ reported "0 valid bases
  everywhere", including the one input where the published answer must appear. Cause: a screen
  passed ~840k candidates and a cap kept an arbitrary 5000 with equal scores. The null result was
  retracted; the log now prints how much it truncated.
- **Two independent counters.** The Romanoff DP's counts overflowed `u128` (the total is ≈1e47 >
  2¹²⁸). The DP's own total check overflowed the same way and passed; the verifier's big-int total
  would have failed. Bins are 256-bit now.
- **Reproduce the previous record byte for byte** before trying to beat it (Yoo's and Griego's
  histograms, PR #281's sha256), so the pipeline is proven on someone else's answer first.

### What transfers to other projects (Rust included)

Nothing here was written in Rust (Python + C++ hot loops), but the pattern carries over directly:

- **Checked or wide integers on anything that counts.** The `u128` overflow above is exactly the
  silent wraparound that release-mode Rust also gives you. Use `checked_*`/`u256` types or a big-int
  crate for totals, and verify the total by a second, independent path.
- **A verifier separate from the optimiser**, with exact arithmetic, as a CLI that a stranger can run.
  In Rust that is a small binary next to the solver, not a function inside it.
- **SAT/LP/MIP before heuristics** for scheduling, packing, allocation or matching problems in a
  product. Rust has bindings for these solvers (`rustsat` with CaDiCaL, `highs`, `good_lp`); not
  tested here, check before relying on them.
- **Symmetry breaking and canonical forms** whenever a search revisits equivalent states (layouts,
  configs, game states): shrinks the search by the size of the group.
- **Log truncation.** Any cap (top-N, timeout, beam width) prints what it dropped, or a "nothing
  found" is worthless.

## What it has in common with daily work

The research loop is the same loop as running a product or a dev cycle: name the number, let
agents move it, refuse any claim the instrument did not confirm. See [[shinka-evolve]] for the
evolution engine and [[agent-patterns-stream2]] for the autoresearch pattern (Karpathy's
program.md + results log).

## Links

- Romanoff C₄₅ certificate: [github.com/fortunto2/romanoff-c45](https://github.com/fortunto2/romanoff-c45)
- Erdős #757 paper and what happened with priority: [[erdos-757-independent-verification]]
- Erdős #757 data and code: [github.com/fortunto2/erdos-757-sidon45](https://github.com/fortunto2/erdos-757-sidon45), DOI [10.5281/zenodo.23494596](https://doi.org/10.5281/zenodo.23494596)
- Tao's table entry: [constants/45a](https://teorth.github.io/optimizationproblems/constants/45a.html)
- ShinkaEvolve fix: [SakanaAI/ShinkaEvolve#198](https://github.com/SakanaAI/ShinkaEvolve/pull/198)

## Learned from

discovery-lab (`docs/records.md`, `docs/targets-scout-2026-10-28.md`, `docs/arena-survey.md`,
`docs/toolbox.md`), sessions 19.10-03.12.2026; status refreshed 24.12.2026 from `docs/records.md`, Tao's
45a page and the EinsteinArena leaderboard.
