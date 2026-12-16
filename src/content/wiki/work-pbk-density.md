---
type: concept
title: "Primes plus powers of five different bases"
description: "Two-sided density bounds for p + bᵏ cover bases 3, 5, 6, 7 and 10."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/discovery-lab-results
index_line: "Zenodo 25206022, v2. Five improved upper bounds over LaVerdi, four lower comparisons over Planitzer. Numerical checks separate from Lean."
cover_number: "5"
cover_label: "Bases checked"
cover: https://rustman.org/covers/work-pbk-density.webp
---

# Primes plus powers of five different bases

How does the answer to [[work-romanoff-c45]] change if we replace powers of two with powers of ten? Among the first N positive integers, mark each number that can be written as a prime plus 1, 10, 100, or another power of ten. A second way to write the same number adds nothing to the count.

For each base b the [December 2026 note](https://doi.org/10.5281/zenodo.25206022) bounds the limiting low and high fractions of marked numbers. The exponent starts at zero. All five rows use the same denominator N.

| Base b | Lower density at least | Upper density strictly below |
|---:|---:|---:|
| 3 | 0.07475736 | 0.33318800 |
| 5 | 0.08183368 | 0.37249070 |
| 6 | 0.05775533 | 0.26222067 |
| 7 | 0.06132869 | 0.28460728 |
| 10 | 0.05615393 | 0.25680440 |

## What changed in version 2

The second calculation keeps more information about how the residue classes shift. It tightens all five upper bounds while leaving the lower certificates untouched. For base ten, for instance, the upper estimate fell from 0.25691972 to 0.25680440.

All five upper estimates improve on A. LaVerdi’s 2026 values. Four lower estimates exceed Planitzer’s printed 2015 values. **Planitzer’s base-ten value is higher** than ours. These comparisons describe the published numbers. The five variants have no separate rows in [[venue-tao-optimization-constants]].

## Repeat the calculation

From [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) run

```sh
results/45a-pbk-bounds/verify.sh
```

The script checks the original certificates and the revised upper calculations in about 35 minutes. Add `--full` to rebuild the histograms. The [certificate repository](https://github.com/fortunto2/romanoff-c45) includes both versions.

The external checkers described in [[work-lean-formalizations]] accepted the finite profile theorems. The decimal bounds still depend on the numerical programs. I have no independent replay of all five numerical rows to cite.
