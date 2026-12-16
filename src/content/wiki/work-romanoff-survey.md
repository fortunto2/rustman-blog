---
type: concept
title: "Densities of primes plus sparse sequences"
description: "A 29-page survey pairs published density estimates with 16 checks of the arithmetic behind them."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/discovery-lab-results
index_line: "Survey, Hexagon 2612.02376 and Zenodo 25238236. Thirteen scoped matches, a counterexample in A05 and numerical discrepancies in M09 and M16."
cover_number: "16"
cover_label: "Arithmetic checks"
cover: https://rustman.org/covers/work-romanoff-survey.webp
---

# Densities of primes plus sparse sequences

Suppose a paper gives a density bound and prints the sums used to obtain it. Can a reader recover that number from the page? Our survey asks this for estimates about primes added to sequences such as powers and Fibonacci numbers.

The [29-page survey](https://doi.org/10.5281/zenodo.25238236) appeared on 15 December 2026. The paper and its [Hexagon copy](https://hexagonmath.org/abs/2612.02376) describe the evidence behind the bounds. The companion code separates the finite calculations a reader can repeat from the arguments about infinitely many integers.

## What a match means

Take the period-24 calculation of Elsholtz and Schlage-Puchta. Starting with their eight upper sums, the checker groups 16,777,215 residues into 16,401 masks. A mask records which cases apply, so residues with the same mask can be counted together. Summing with downward rounding gives **0.107888582032473464** for the lower estimate.

That check starts from the authors’ eight numbers. It leaves the derivation of those inputs to the original argument. Another check finds a prime witness for the modulus printed by Sun. The Fibonacci calculation goes only through 10⁸. Each row has its own stopping point.

Of 16 checks, **13 matched within the stated scope**. A05 gives a counterexample to the printed progression. M09 shows that rounding down cannot justify the stated upper bound. In M16 the printed factors give 1.15706139, above the quoted 1.15705. These findings concern the specific printed claims.

## Reproduce the tables’ arithmetic

A fresh run needs seven pinned manifests that the verifier fetches from A. LaVerdi’s `verified-results` repository. On 16 December 2026 the repository returned HTTP 404, leaving the manifests unavailable from the original source.

If you have the manifests cached, open [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) and run

```sh
results/45a-romanoff-survey/verify.sh
```

The Rust and Python checks take about a minute. The named authors supplied the results being checked. I have no outside review of the survey to report. It adds no bound to Tao’s table. Our own estimates are in [[work-romanoff-c45]] and [[work-pbk-density]].
