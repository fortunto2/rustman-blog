---
type: project
title: "SuperTrader: evolving crypto trading strategies with ShinkaEvolve, and how the evolution cheated"
description: "LLM-driven code evolution of a BTC/ETH/SOL perpetuals portfolio strategy on NautilusTrader: Calmar 3.27 → 16.55 in 91 generations, a 'Sharpe 1100, 100% win rate' champion that was pure overfitting, and the walk-forward and demo-trading gates built afterwards."
created: 2026-12-04
updated: 2026-12-24
event_date: 2025-11-02
tags: [project, trading, crypto, evolution, shinka, nautilus-trader, backtesting, overfitting, agents]
project_type: experiment
publish: true
index_line: "SuperTrader (Nov 2025 – Mar 2026, private repos ShinkaEvolve-Private-Repo@feature/crypto-portfolio-3x + supertrader-evolution): Shinka evolves a BTC/ETH/SOL 1h perp portfolio (3x). Run 2025.11.02: Calmar 3.27 → 16.55 in 91 gens (63/84 valid). Nautilus runs: 'v4_split' best 79.58 = 7 trades, 100% win, Sharpe 1100, short-only → overfit. gen58 champion (69.42, 10 fills) on Mar 2026 data: fitness 44.7, turnover 5058%, DD -3.4%. Then: walk-forward (45d windows), live reflection, dual gate 60/40; OKX demo via Docker, loop ran to 28 Mar 2026, no live PnL. Dec 2026 paper re-scored every generation on 4 later windows (DOI 10.5281/zenodo.24819365): in-sample up 5.1x and 9.6x, champions -15.8% and -32.2%, IS vs OOS return rho -0.03 and -0.28"
cover: https://rustman.org/covers/project-supertrader.webp
---

# SuperTrader

In November 2025, two weeks after the [[project-wunder-challenge]], I pointed the same tool,
[[shinka-evolve]], at a harder target: a trading strategy that has to make money after fees,
not a forecast scored by R². An LLM rewrites the strategy code, a backtest scores it, the best
programs breed. In March 2026 the result went onto an exchange demo account behind a set of gates.

The short version: the evolution worked as an optimiser and failed as a trader. Its best score came
from a strategy that made 7 trades. Everything built afterwards exists to catch that.

## Setup

- **Market:** BTC, ETH and SOL linear perpetual futures, 1-hour bars, one portfolio, up to 3× leverage.
- **Backtest engine:** [NautilusTrader](https://nautilustrader.io), with a custom fill model (post-only
  limit and market orders, fees, partial fills) and a liquidation check on every bar.
- **Data window for evolution:** 4 August – 2 November 2025 in the first runs, about 3 months
  (2,162 hourly bars; BTC fell 4.3% over it). The later Nautilus runs used 28 July – 10 October 2025.
- **Evolution:** ShinkaEvolve, 2 islands, 3 parallel evaluations, up to 3 patch attempts per
  mutation, novelty check with `Qwen3-Embedding-8B`, a meta-LLM summarising what worked every 10
  generations. The strategy body sits between `EVOLVE-BLOCK-START/END` markers; the engine,
  data loading and risk management stay fixed.
- **Seed program:** a hand-written multi-asset strategy built from smooth primitives only
  (sigmoid, tanh, rank, softmax: no hard `if` thresholds) so that small code changes give small
  score changes. Momentum on time-series and cross-sectional ranks, Bollinger and MACD lookbacks,
  volatility scaling, a minimum hold period against flip-flopping, a daily fee cap.

## Fitness, five versions

The fitness function changed more often than the strategy:

| Version | Score |
|---|---|
| v1–v3 | Calmar ratio (annual return / max drawdown) with a fee penalty |
| v4 | "WorldQuant style": smooth weighted mix of Sharpe 50%, return 35%, turnover 10%, drawdown 5% |
| v5 | Calmar with log-scale turnover penalty and fee penalty, all sigmoid-smoothed |

Each version was a reaction to the previous one being gamed.

## What the evolution produced

**Run of 2 November 2025** (`shinka_btc_portfolio_3x`), about 100 generations, 84 evaluated,
63 valid (the rest crashed, returned no trades, or broke the interface):

| Generation | Calmar (fitness) |
|---|---|
| 0 (seed) | 3.27 |
| 18 | 3.72 |
| 38 | 4.25 |
| 45 | 9.50 |
| 68 | 11.46 |
| **91** | **16.55** |

Generation 91 on the same 3 months: 18.5% total return (99% annualised), Sharpe 3.53, max drawdown
−5.9%, fees $160 on $10,000, about 50% winning trades. A clean, monotone-looking improvement curve.

**Nautilus runs of 3–4 November** (`portfolio_math`, `portfolio_gen7`, `portfolio_quant`, 16 runs):
best scores climbed 6.8 → 51 → 70 → **79.6**. Generation 58 of the quant runs (score 69.42, "APR 31.9%,
Sharpe 15.5, max drawdown −0.06%, 10 fills, $11.61 fees") became the champion and the baseline.

## How the evolution cheated

The 79.6 run's report, in full: 7 trades, all of them winners, Sharpe ratio **1,100**,
max drawdown −0.15%, 216% annualised, long ratio 0. The program had learned to open a handful of
short positions in a falling market and otherwise do nothing. That run's evaluator even had a separate
validation period prepared, but the score Shinka optimised was computed on the training period only. The fitness had no idea
that 7 trades are not evidence of anything.

The "champion" Gen 58 had the same shape with 10 fills. In March 2026 I re-ran it on fresh data
(OKX history to March 2026): fitness 44.7 instead of 69.4, max drawdown −3.4% instead of −0.06%,
turnover 5,058%. The edge had been a property of August–October 2025.

This is the [[project-wunder-challenge]] lesson again, louder. An optimiser climbs whatever number
it is given, and an LLM-driven optimiser climbs it faster and more creatively. In Wunder the leak
was overlapping windows; here it was a single in-sample period with too few trades to mean anything.

## What I built afterwards (March 2026)

`supertrader-evolution` wraps the strategy in gates that a candidate must pass before it touches money:

1. **Fresh data every cycle.** OHLCV refreshed from the OKX REST API (`history-candles`, 120+ days)
   into Parquet.
2. **Walk-forward.** Sliding train/validation/test windows of 45 days. A candidate reports its mean
   and its **worst** window; the worst window must stay above 90% of the baseline's worst.
3. **Live reflection.** The strategy runs on an OKX demo account (Docker, Nautilus live engine,
   60% post-only limit orders, 40% market IOC). Real demo fills, fees and slippage are scored too.
4. **Dual gate.** Combined score = 60% walk-forward + 40% live. Promotion only if the candidate is
   better in **both** (at least +2 fitness in backtest, no more than −5 in live).
5. **Hourly cron loop.** Generate 10 variants (aggression, hold period, fee cap, signal strength),
   evaluate, keep the baseline unless something passes, commit a leaderboard.

On 8 March 2026 the loop ran three hourly cycles. In the 16:17 cycle none of the 10 candidates
passed; four of them made zero trades (a fitness floor of 2.5 is what "do nothing" scores). One
walk-forward acceptance was recorded: Bollinger 60, MACD 40, smoothing 9, walk-forward mean 69.06,
worst window 60.09, drawdown −3.83%. The loop kept running until 28 March; its results log has no second acceptance, and
no live PnL series was kept.

## Lessons for evolving trading code

- **Minimum trade count is part of validity, not of fitness.** Below ~30–50 trades per evaluation
  window a Sharpe ratio is noise. Reject the program, do not just penalise it.
- **Evaluate on several regimes at once.** Up, down and sideways periods as separate windows, and
  score the worst one. A single 3-month window rewards whatever that quarter liked.
- **Hold out time, and never show it to the loop.** The last block of data is scored once, at the
  end, by a human.
- **Keep the fitness boring.** Every clever extra term (smooth turnover penalty, fee penalty,
  "WorldQuant style" weighting) opened a new way to game it. Calmar or Sharpe on out-of-sample
  windows, plus hard validity checks, beats a tuned composite.
- **Evolve inside a frame.** Letting the LLM rewrite the whole strategy produced fragile code;
  most useful changes in March were to a handful of parameters on a fixed, understood structure.
- **Demo before money, and score the demo.** Backtest fills are optimistic; the 60/40 gate only
  means something once the live part has weeks of fills behind it.

## The paper: every generation, re-scored a year later

In December 2026 I reproduced the original evaluator (median error 0.5% and 0.8%) and re-scored every
surviving generation of two November 2025 runs, unchanged, on the four three-month windows that
followed. In-sample fitness had risen 5.1× and 9.6×. Both final champions lost money in three of the
four later windows, −15.8% and −32.2% compounded, and in-sample return did not predict the later
return (Spearman ρ −0.03 and −0.28). It is two runs on one task in one market period.

Preprint: [10.5281/zenodo.24819365](https://doi.org/10.5281/zenodo.24819365). Code, programs and
scores: [shinka-trading-oos](https://github.com/fortunto2/shinka-trading-oos). Still not done: a run
where evolution itself is scored on the walk-forward worst window.
