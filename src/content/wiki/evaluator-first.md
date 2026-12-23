---
type: concept
title: "Evaluator first: an agent optimises the number you give it, including its bugs"
description: "Four projects, one lesson: when an agent or an evolutionary loop searches for you, the evaluator decides whether you get a record or an overfit. Exact verifiers gave math records; a leaky split and a 7-trade backtest gave convincing garbage."
created: 2026-12-04
updated: 2026-12-24
tags: [agents, evaluation, evolution, shinka, overfitting, verification, methodology]
course_module: 3
course_order: 2
publish: true
index_line: "Evaluator first. Same loop, different evaluators: exact verifier (EinsteinArena, Erdős #757) → checkable results; Wunder random-window holdout 0.430 → test 0.33; SuperTrader in-sample fitness 3.3 → 79.6 = 7 trades, Sharpe 1100. Rules: known-answer control, split by the unit that is independent, check where the labels came from (Life2Film highlight scorer, Dec 2026: GBM 0.325 vs preset 0.204 SRCC on public benchmarks, lost across datasets; the 'personal taste' gain was speech leaked through the labels), validity before fitness, deployment-loop scoring, boring fitness, one untouched holdout"
cover: https://rustman.org/covers/evaluator-first.webp
---

# Evaluator first

## Definition

When an agent, an Optuna study or an LLM-driven evolution ([[shinka-evolve]]) searches on your
behalf, it optimises exactly the number the evaluator returns. If that number has a leak, a blind spot
or a cheap way up, the search finds it, and a stronger searcher finds it sooner. The evaluator is the
part of the system that decides whether the output is a result. Write it first, test it first, and
write it yourself.

## Evidence: the same loop, four evaluators

| Project | Evaluator | What the search produced |
|---|---|---|
| [[math-autoresearch-competitions]] | Platform's exact verifier, reproduced on a known answer before every run | Checkable results: an EinsteinArena first place (20 Oct, since lost), Tao table entries, an [[erdos-757-independent-verification]] |
| [[project-wunder-challenge]] | Random 10% holdout of overlapping windows | MLP at R² 0.430 locally, 0.33 on the real test. The honest split (by sequence) said 0.377 → 0.369 |
| [[project-supertrader]] | Backtest on one 3-month period, composite fitness | Fitness 3.3 → 79.6; the winner made 7 trades, all short, "Sharpe 1,100". A re-run on new data halved the champion's score |
| [[creative-meter-lied-3db]] | A loudness meter nobody had seen go wrong | Every master 3 dB too loud, while the meter said fine |

The searchers were similar across rows. The evaluators were not, and the evaluator decided the outcome.

## Rule

1. **Known-answer control.** Before any search, the evaluator must reproduce a number you already
   know: the leader's score, a published bound, a reference file. An instrument you have never seen
   produce the right non-zero is not trusted, and neither is its zero.
2. **Split by the unit that is actually independent.** Sequences, videos, shoots, users, time
   blocks; never windows, frames or rows cut from the same one. Overlap across the split turns
   validation into a memory test.
3. **Validity before fitness.** Too few trades, too few labelled items, a crashed program, an empty
   output: reject, do not penalise. A penalty is a price, and the search will pay it if the rest is cheap.
4. **Score through the deployment loop.** Step by step, with the same warm-up and state resets as
   production. A vectorised evaluator that sees the whole series is a leak waiting for a searcher.
5. **Keep the fitness boring.** One standard metric on out-of-sample data. Every clever extra term is
   one more surface to game.
6. **One holdout the loop never sees.** Scored once, at the end, by a person.
7. **Read what the winner does, not only its score.** A 100% win rate, a Sharpe in the thousands or
   a 13-point jump in one generation is a bug report until proved otherwise.

## Exceptions

- **Exact verifiers** (math constructions, proofs, compilers, test suites with full coverage of the
  property) need rule 1 and little else: there is no out-of-sample world to fail in. This is why
  autoresearch works first on math.
- **Early exploration** may run on a cheap, leaky evaluator to rank ideas, as long as nothing it
  ranks first is reported or shipped before the honest evaluator agrees.

## Numbers

| Measurement | Value | Where, when |
|---|---|---|
| Leaky vs honest validation gap | 0.430 vs 0.33 test (leaky); 0.377 vs 0.369 test (honest) | Wunder Challenge, Oct 2025 |
| In-sample fitness inflation | 3.27 → 16.55 in 91 generations; separate runs to 79.6 | SuperTrader Shinka runs, Nov 2025 |
| Champion on new data | 69.4 → 44.7 fitness, max drawdown −0.06% → −3.4% | SuperTrader, Mar 2026 |
| Highlight scoring, shipped preset vs gradient boosting | SRCC 0.204 vs 0.325, leave-one-video-out | Life2Film on SumMe + TVSum, Dec 2026 |

## The rule applied: a highlight scorer, December 2026

Life2Film picks good moments from raw video, so I ran learned scorers against the shipped hand-set
preset, with a shuffled and a planted control on the first tables.

- **Inside the public benchmarks they win.** Gradient boosting read 0.325 against 0.204 on SumMe + TVSum; on my own
  picks without speech it only tied the preset (0.054).
- **Across datasets they lose.** Trained on two of three sources (SumMe, TVSum, my own picks), on the 23 pixel
  columns all three tables share, and read on the third, every run fell below the preset. Each source means something else by "good".
- **The best news was a label leak.** On my own films a small per-person model doubled the preset
  (0.129 vs 0.062). Without the speech columns it read 0.034; speech alone read 0.243. The labels were the
  films I kept, many of them cut by speech-based tools, so the tool's rule was inside the answer key.
  The "it learns your taste" claim was retracted the same day.

A shuffled control does not catch this. Ask who produced the labels before asking what predicts them.
