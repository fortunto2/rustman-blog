---
type: project
title: "Wunder Challenge 2025: next-market-state forecasting on a CPU budget"
description: "Two weeks of agent-driven model search for Wunder Fund's 2025 forecasting competition: 27 submissions from CatBoost to TSMixer ensembles, the final 4×TSMixer architecture and training recipe, best test R² 0.3689 against a leader at 0.388, and how to do this properly for trading."
created: 2026-12-04
event_date: 2025-10-01
tags: [project, ml, time-series, forecasting, competition, trading, tsmixer, agents, shinka]
project_type: experiment
publish: true
index_line: "Wunder Challenge 2025 (wundernn.io, HFT firm Wunder Fund, $13.6k pool, deadline 01.12.2025): 32-dim market state, next-step R². 27 subs; best test R² 0.3689 = 4×TSMixer (window 15, ff 256, 56,512 params each, 0.86 MB, median) vs leader 0.388; v007 MLP random-window holdout 0.430 → test 0.33 (leak), seq_ix k-fold 0.377 → test 0.369 (honest). Shinka evolution scaffolded in ShinkaEvolve/examples/wundernn, never run. Code: private fortunto2/wunder_challenge. Champions not selected → no final rank"
cover: https://rustman.org/covers/project-wunder-challenge.webp
---

# Wunder Challenge 2025

[wundernn.io](https://wundernn.io) is a public ML competition run by Wunder Fund, a high-frequency
trading firm. The 2025 edition: predict the next market state from the sequence of previous states.
Prize pool $13,600, submission deadline 1 December 2025. On 4 November 2025 the organisers reported
2,420 registered participants, 513 with a submission, and a best R² of 0.3900.

I worked on it for about two weeks in October 2025. Most of the search was done by a coding agent
(Claude Code) on a rented H100: I set the direction, it wrote training scripts, ran them, packaged
submissions and kept a progress log; I read the logs and decided what to try next. My best model
scored **R² 0.3689** on the public test set; the leader at the time had 0.388.

## The task

- Each row is one market state: 32 anonymised numeric features.
- Sequences are 1,000 steps long and independent of each other (shuffled `seq_ix`).
  Steps 0–99 are warm-up, the rest are scored.
- The model is called step by step and must return the next 32-vector:

  ```python
  class PredictionModel:
      def predict(self, data_point) -> np.ndarray | None:
          # data_point.seq_ix, .step_in_seq, .need_prediction, .state (32 floats)
          ...
  ```

- Score: R² computed per feature, averaged over the 32 features.
- Constraints: inference on 1 CPU core, at most 60 minutes for the whole test set
  (about 450K calls, so a few milliseconds per step), ZIP under 60 MB.
- About 500 training sequences (`train.parquet`, 135 MB); the hidden test set is about the same size.

Next-step R² of 0.37 sounds low. It is not: most of the market state is noise, and the leader's 0.39
shows where the ceiling sits on this data.

## Steps, in order

1. **Baselines (v001–v004).** Last-value and mean predictors, then FFT features + ridge regression.
   These set the floor and check that the packaging and the step-by-step interface work.
2. **Gradient boosting (v003, v010).** 32 per-channel CatBoost models on GPU over a window of lagged
   values. Strong, but 32 models are slow on one CPU core and heavy in the ZIP.
3. **Distillation into an MLP (v005–v008).** A 2-layer MLP over a flattened window (15 × 32 = 480
   inputs → 228 hidden → 32), trained on `0.7 · MSE(target) + 0.3 · MSE(CatBoost prediction)`.
   Optuna (TPE + median pruner, 50+ trials) over window 8–16, hidden 160–256, dropout, lr, weight
   decay, stride. Local R² 0.430, **test 0.33**. See "Validation" below for why.
4. **Bigger networks (v016–v021).** Temporal-attention MLP (4 heads, d_model 128–160) and a deep
   residual MLP, 1.5–2.3M parameters, 5-fold by sequence, multiple seeds, FP16 weights.
   Test 0.343–0.355. More capacity did not help.
5. **TSMixer (v022–v027).** An all-MLP mixer from the TSMixer paper, tiny and fast. Seed ensembles
   with median aggregation. **Best: v023, test 0.3689.** 024 mixed TSMixer with attention MLPs (0.3648).
   025–027 tried 8–14 TSMixer seeds and TorchScript-compiled models for faster inference;
   their test scores were not recorded.
6. **Evolution (not run).** Submission 023 was wired up as the seed program for
   [[shinka-evolve]] (`examples/wundernn`: `initial.py`, `evaluate.py`, `run_evo.py`, fitness =
   mean R² on a mini validation set), but no evolution run was recorded.

## Results (test R², scored by the platform)

| Submission | Model | Params / size | Test R² |
|---|---|---|---|
| 007 | Distilled MLP, Optuna-tuned | 116K, 0.46 MB | 0.33 |
| 016 / 018 | Temporal-attention MLP | 1.5–2.3M, 5.8–8.2 MB | 0.3445 |
| 017 | Deep residual MLP | 1.6M | 0.3430 |
| 019 | 2 × attention MLP, FP16, median | 16 MB | 0.3507 |
| 021 | 4 × attention MLP, FP16 | 9.2 MB | 0.3548 |
| 022 | 4 × TSMixer small | 0.20 MB | 0.3446 |
| **023** | **4 × TSMixer large, median** | **4 × 56,512 params, 0.86 MB** | **0.3689** |
| 024 | 2 TSMixer + 2 attention MLP | 8.6 MB | 0.3648 |

## Final architecture

TSMixer (Chen et al., 2023) alternates two kinds of MLP: one mixes along **time** (each feature sees
the 15 past steps), the other mixes across **features** (each step sees all 32 features). No attention,
no recurrence. A final linear layer projects 15 time steps down to 1.

```
input  (15 steps × 32 features)
  └─ 3 × MixerLayer
       ├─ TimeMixing:    LayerNorm → Linear(15→15) over time → GELU → Dropout → + residual
       └─ FeatureMixing: LayerNorm → Linear(32→256) → GELU → Dropout → Linear(256→32) → Dropout → + residual
  └─ temporal projection: Linear(15→1)
output (1 × 32)  = next state
```

`num_blocks=4` in the config builds 3 mixer layers in this implementation (`torchtsmixer`), for
56,512 parameters per model. Four models trained with seeds 50–53 are combined by the per-feature
median. The whole submission is 0.86 MB.

Inference is a ring buffer of the last 15 states per sequence:

```python
def predict(self, dp):
    if dp.seq_ix != self.seq:            # new independent sequence: forget everything
        self.seq, self.hist = dp.seq_ix, []
    self.hist.append(dp.state.copy())
    if not dp.need_prediction:
        return None
    if len(self.hist) < 15:              # cold start
        return np.mean(self.hist, axis=0).astype(np.float32)
    x = torch.from_numpy(np.array(self.hist[-15:], np.float32))[None]
    preds = [m(x)[0, 0].numpy() for m in self.models]
    return np.median(preds, axis=0).astype(np.float32)
```

### Training recipe

| Setting | Value |
|---|---|
| Samples | every sliding window of 15 steps in every sequence, target = step 16 (stride 1) |
| Split | 5-fold **by `seq_ix`**; released models trained on fold 0 |
| Loss | MSE on the raw 32-vector (no extra normalisation; LayerNorm inside the model) |
| Optimiser | AdamW, lr 1e-3, weight decay 1e-5, batch 2,048 |
| Schedule | cosine annealing to 1% of lr over 100 epochs, early stopping patience 15 on validation R² |
| Hardware | one H100; a model trains in minutes; best epoch around 42 |
| Validation R² per seed | 0.3761–0.3773 (fold 0) → ensemble 0.3689 on the test set |

## Validation: the lesson that cost the most

The distilled MLP (v007) scored **0.430** on a random 10% holdout of training windows and **0.33** on
the test set. Overlapping windows from the same sequence sat on both sides of the split, so the
holdout mostly measured memorisation, and 50 Optuna trials tuned straight into it.

The TSMixer models were validated on whole held-out sequences (k-fold by `seq_ix`) and scored through
the same step-by-step loop as the platform: 0.377 locally, 0.369 on test. That gap of 0.008 is what an
honest validation looks like. Every decision made against the leaky number was wasted.

## What I learned

- **The smallest good model won.** A 56K-parameter TSMixer beat 1.5–2.3M-parameter attention and
  residual MLPs on the real test set, while being 10× smaller and faster on CPU.
- **Seed ensembles with median pay a steady +1–2%**, and cost almost nothing at this size.
- **FP16 halves the size for under 0.2% R².**
- **An agent will optimise whatever number you give it.** It found a leaky metric and climbed it for days.
  The evaluator is the part to write yourself.
- **Read the end-of-competition mail.** After the deadline you must pick up to three "champions"
  for the private test set. I missed that step, so my final private-leaderboard rank does not exist.

## How to do this properly for trading

The competition scores the next state. A trading system is scored by money after costs, and the two
are not the same thing. What carries over, and what has to change:

1. **Split by time, never by random windows.** Market data is not exchangeable the way Wunder's shuffled
   sequences are. Use walk-forward (train on the past, test on the next block, roll forward), or purged
   k-fold with an embargo gap so that no training window overlaps a test window.
2. **Score with the deployment loop.** Feed the model one bar at a time, exactly as live, with the same
   warm-up and state reset. A vectorised evaluator that sees the whole series is a leak waiting to happen.
3. **Forecast the quantity you trade on.** Predict the return or direction over the holding horizon, not
   the raw state. Then convert the forecast into positions and measure PnL, Sharpe, max drawdown and
   turnover **after fees and slippage**. A model with lower R² and lower turnover often makes more money.
4. **Budget latency into the objective.** The CPU limit is what made the small model win here; in live
   trading the limit is milliseconds per tick. Keep it in the fitness, not as an afterthought.
5. **Start with a small mixer + seed ensemble.** TSMixer (window 15–30, 3 layers, ff 256, about 60K
   parameters, median of 4–8 seeds) is a strong, cheap baseline. Beat it before trying transformers.
6. **Gate promotion on two numbers.** A new model replaces the old one only if it is better both in the
   walk-forward backtest and on paper/demo trading over the same period.
7. **Only then search.** LLM-driven code evolution (Shinka and similar) is worth running once the
   evaluator is leak-free and cost-aware. Otherwise it finds the leak faster than a human would.

The same lessons, learned the hard way on a real trading strategy evolved with Shinka, are in
[[project-supertrader]].

## Later editions

Wunder ran the competition again: a second round from January to early March 2026, and a third
("Connectome", with a new metric) from 11 September to 15 November 2026, with 1,445 teams on the board.
The #1 score there is 0.67768, and #5 is 0.67615.

## Open research directions

1. Run the Shinka evolution with the leak-free evaluator and compare it with the hand-guided agent at an
   equal compute budget. That comparison is the paper, not the leaderboard rank.
2. Make the budget part of the search: fitness = R² minus a penalty for CPU milliseconds per step.
3. Recurrent state models (GRU, Mamba-2) that carry state across the 1,000 steps instead of re-reading a
   15-step window. The site is literally called "RNN challenge", and none was tried.
