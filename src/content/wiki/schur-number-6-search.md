---
type: concept
title: "Schur number S(6): one day and $1.5 of SAT toward 539"
description: "A first round of SAT search for a Schur 6-colouring of 1..539, paused; the lower bound has since reached 545, so the next target is 546."
created: 2026-12-04
tags: [agents, research, math, sat, schur, ramsey, modal, autoresearch]
publish: true
feed: true
github: fortunto2/schur-6
related: [math-autoresearch-competitions, erdos-757-independent-verification, cheap-compute-cpu-gpu]
learned_from: 48463094-34aa-4bb1-9220-c0d03718c616
index_line: "Schur S(6): lower bound now 545 (Onur Eser, 12 Dec 2026), target 546. Our round 1 (4 Dec, paused, fortunto2/schur-6) aimed at 539, now moot: lemma that palindromic sum-free mod N is impossible when 3|N; Chen 537 reproduced in 210-231 s; 18 frame families mod 540 UNSAT (uncertified); ~20 core-h, ~$1.5 on Modal."
cover: https://rustman.org/covers/schur-number-6-search.webp
updated: 2026-12-24
---

# Schur number S(6): one day and $1.5 of SAT toward 539

A side quest from [[math-autoresearch-competitions]]. I picked it on lefttosolve.com, built a
SAT harness for it in an afternoon, spent about $1.5 of Modal on a first round, and paused it.
No 539. This page is for whoever wants to pick it up, me included.

**Update, 24 December 2026: the target is gone.** Onur Eser published a colouring of 1..545 on
12 December, listed on [BeatArXiv](https://beatarxiv.org/problems/schur-k6/) on 19 December, so
S(6) ≥ 545. A check of the [witness](https://raw.githubusercontent.com/beatarxiv/beatarxiv/main/papers/schur-k6/submissions/eser_545.json)
found no monochromatic x + y = z. The next target is 546. What follows is the record of round 1.

## The problem

Colour the integers 1..n with 6 colours so that no colour contains x, y and x + y (x = y
allowed). S(6) is the largest n for which this works. S(5) = 160 (Heule, 2017, by SAT with a
checked proof). For six colours only bounds are known, and a lower bound is a single
colouring anyone can check in a millisecond. That makes it a good agent problem: a cheap exact
verifier and a number that either goes up or does not. A 539 would also give R_6(3) >= 541.

## The record moved twice before we started, and again after

- **536**: Fredricksen and Sweet, 2000, symmetric sum-free partitions.
- **537**: Chen, Zhu and Long, arXiv:2610.31362 (22 Oct 2026). All 131 of their colourings are
  palindromic and sum-free modulo 538, found with kissat on a structured "frame" encoding.
- **538**: A. McKenna, November 2026, with a Lean 4 proof (doi:10.5281/zenodo.23937655).
- Chen et al. then ran a 24.5-hour evolve campaign for 539: 8 islands of Claude, GPT and
  Gemini, 1676 programs. They found 1021 colourings of length 538, all close to McKenna's, and no 539.
- **545**: Onur Eser, 12 December 2026, by a partial colouring reflected modulo 546 and then repaired.

lefttosolve still listed 537 when I looked. **Read the sources, not the problem page**: I
retargeted from 538 to 539 after an hour, before writing any search code.

## Two facts that shape the search

1. **McKenna's 538 is not symmetric.** Both his words fail to be palindromic, and both break
   6-7 triples modulo 539. The record left the family that produced 536 and 537.
2. **No symmetric 539 exists.** If a colouring is palindromic (c(x) = c(N - x)) and sum-free
   mod N, then 3 cannot divide N: take x = N/3, then 2x = N - x has the colour of x. A 539 in
   that family needs N = 540, which 3 divides. So the symmetric family goes 538 (N = 539) to
   540 (N = 541), skipping 539. A 539 is either asymmetric or the prefix of a symmetric 540.

## Round 1: 33 jobs on Modal

kissat 4.0.4, one Modal function per job (1 core, 2 GiB, 2-hour cap). About 20 core-hours,
about $1.5 including restarts.

| Family | Result |
|---|---|
| Known answer: Chen's frame at n=537 | found again, 210 s and 231 s |
| Same frame without reflection, n=539, mod 540, 18 (Q, d) pairs around Chen's | all UNSAT, 6-59 min each |
| McKenna's word with the first 250-450 cells fixed, extended to 539 | UNSAT in 0.1 s; the same prefix at n=538 is SAT, so the encoding is fine |
| Palindromic mod 539 (a symmetric 538) | timeout, 4 seeds x 2 h |
| Palindromic mod 541 (a symmetric 540) | timeout, 2 seeds x 2 h; the other 2 were preempted again and again and stopped |

The UNSATs carry no checked DRAT certificate yet, so they are leads, not theorems. The
palindromic families are the real open question: two hours on one core is not enough to settle them.

## If you pick it up

Cube-and-conquer on the palindromic 538 and 540 families was measured the same evening, on a rented
128-thread box for about $0.63: 1074 cubes per family, and the first 64 of each all timed out at one
hour. With 545 reached, a full run and the certificates toward 539 are moot. The 18 frame UNSATs stay uncertified leads. For n = 546 the
symmetric family has N = 547, which 3 does not divide, so the lemma above does not rule it out.
Start from the 545 witness and its repair method.

## What carried over from earlier rounds

- **Known answer first.** The harness re-finds Chen's 537 and accepts every published 537/538
  word before any new run. The prefix family returned UNSAT in 0.1 s; that number was
  believed only after the same prefix with n = 538 came back SAT.
- **Only one module says "valid".** Every SAT answer is decoded and re-checked by a short
  verifier. A solver's UNSAT is logged as UNSAT-UNCERTIFIED.
- **Modal for CPU fan-out**: no box to rent or destroy, per-second billing, worst case printed
  and capped before launch. A preempted function restarts from zero. In this run 3 jobs
  restarted, and one 2-hour job came back 4 hours later. Leave room for that in the budget.
  Modal bills per workspace, so another project's app on the same account shows up in your
  month total. Count your own spend from the receipts.

## Learned from

The session of 2026-12-04 in discovery-lab. Repository with the code, the CNF families, the
Modal receipts and a dated journal: [github.com/fortunto2/schur-6](https://github.com/fortunto2/schur-6).
