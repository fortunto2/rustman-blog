---
type: concept
title: "How often is an integer a prime plus a power of two?"
description: "Rustam Salavatov and AI agents obtained computational bounds on Romanoff’s constant: a paper with 0.11140885 and 0.48926165, and a later upper bound of 0.4892527."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/romanoff-c45
index_line: "C45, Tao 45a. Paper 25206004: >=0.11140885, <0.48926165; ours since 17 Dec <0.4892527 (PR #1071, romanoff-c45 v1.6.0). Eriksson replayed the lower one. R0 enclosed. Rival rows: status table in math-with-agents."
cover_number: "0.4892527"
cover_label: "Our upper bound, 17 Dec"
cover: https://rustman.org/covers/work-romanoff-c45.webp
updated: 2026-12-24
---

# How often is an integer a prime plus a power of two?

Write down every odd number of the form p + 2ᵏ, with p prime and k a nonnegative integer. Count each integer once, however many representations it has. Divide the count through N by N. How high and how low can this fraction go as N tends to infinity?

The [paper](https://doi.org/10.5281/zenodo.25206004) gives **lower density ≥ 0.11140885** and **upper density < 0.48926165**. These inequalities make sense even if the fraction has no limit. The denominator counts all positive integers, including the even ones.

## Two calculations

For the upper bound, rule out residue classes where subtracting a power of two forces divisibility by a small prime. We extended A. LaVerdi’s construction using a 51-prime base and 17,792 units. The certificate retains the base profile modulo four for the 400 units with the largest contrast. Rounding outwards and adding the final terms exactly gives an upper estimate of 141020067608644857 / 2⁵⁸.

For the lower bound we used L. Eriksson’s method and 71-prime modulus. His method evaluates 32,768 Jensen cells; our change was to track all 1,008 divisors of the base period. A separate Python evaluator and the Rust engine agreed to the precision claimed.

Eriksson was the first to refute Pintz’s bound R₀ < 1.93656. He showed that 1.936677 < R₀ < 1.936833. We used his method with a larger cutoff to improve the upper endpoint. Our calculation gives **1.9366749103 < R₀ < 1.9367786262**. See [[work-six-replays]] for why the lower endpoint matters.

## Check the evidence

[Tao’s table](https://teorth.github.io/optimizationproblems/constants/45a.html) added the [upper bound](https://github.com/teorth/optimizationproblems/pull/785) on 13 December 2026 and the [lower bound](https://github.com/teorth/optimizationproblems/pull/804) on 14 December. L. Eriksson replayed the lower certificate on 16 December and obtained 0.11140885461906357.

On 17 December we tightened the upper bound to **0.4892527** ([PR #1071](https://github.com/teorth/optimizationproblems/pull/1071), merged 18 December; [certificate](https://github.com/fortunto2/romanoff-c45/tree/v1.6.0/certs/c45-phase)). It uses the conditioning events of N. Tiruviluamala and D. Wright; the tighter enclosure on each bin is ours. The paper does not include it. Later rows by others may be lower: the table in [[math-with-agents]] says where both sides stood when last checked.

From [romanoff-c45](https://github.com/fortunto2/romanoff-c45), run the lower check with

```sh
cd certs/c45-lower && ./verify.sh
```

The [Hexagon paper](https://hexagonmath.org/abs/2612.02030) covers both arguments. The numerical upper evaluation goes beyond the 0.4925 bound proved in [[work-lean-formalizations]]. See [[math-with-agents]] for the review process.
