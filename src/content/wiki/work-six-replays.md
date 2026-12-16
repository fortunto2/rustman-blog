---
type: concept
title: "Six independent replays of mathematical bounds"
description: "Six checks cover Sidon sets, diagonal Ramsey numbers and Romanoff densities, followed by a separate replay of the Lean proof of 6/11*."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/discovery-lab-results
index_line: "Zenodo 25156945 v2. Six replays, with a subsequent correction concerning R₀. Separate 6/11 replay published on 16 Dec."
cover_number: "6"
cover_label: "Replays in the note"
cover: https://rustman.org/covers/work-six-replays.webp
---

# Six independent replays of mathematical bounds

What can another researcher establish from a proof repository? The [seven-page note, v2](https://doi.org/10.5281/zenodo.25156945) of 13 December 2026 reports six cases. In each case the original authors own the result. Our contribution is the check and an account of what it covers.

| Original work | What we reproduced |
|---|---|
| R. Iqbal, Erdős #757 | Lean proof of the lower bound 7/13 |
| A. Ouahchi, Erdős #757 | Lean proof of 8/15 |
| R. Iqbal, diagonal Ramsey | [C₁₇ ≤ 3.7589*](https://teorth.github.io/optimizationproblems/constants/17a.html). Lean checks the reduction. The instance depends on two exact numerical verifiers. |
| A. LaVerdi, Romanoff | Our sum was at most 0.48935465445623648 |
| InfinitySpeed, using D. N. Giraudin’s lemma | Our sum was approximately 0.48935511642713151 |
| T. S. Tomar (0.110825); D. N. Giraudin (0.11096505) | Arithmetic reproduced for the supplied inputs |

**Correction after the linked v2 note.** Version 2 reported the lower calculations as confirmed. This page corrects the last row; the archived v2 has not yet been revised. Both lower certificates assume Pintz’s bound R₀ < 1.93656. L. Eriksson was the first to refute it. He showed that 1.936677 < R₀ < 1.936833. We used his method with a larger cutoff to improve the upper endpoint. See [[work-romanoff-c45]]. As the [public verification notes](https://github.com/fortunto2/discovery-lab-results/tree/main/results/45a-lower-verify-tomar-giraudin) explain, the arithmetic checks out with the supplied inputs, but the false assumption invalidates the inference to the lower bounds 0.110825 and 0.11096505. Both numbers remain true as bounds, because 0.111362 [E2026] and our 0.11140885 exceed them; only their original derivations fail.

On 14 December 2026 Tao removed the asterisk from Iqbal’s 7/13 row on [page 5b](https://teorth.github.io/optimizationproblems/constants/5b.html). The page counts Iqbal’s own proof and verifier as one confirmation and [our independent replay](https://github.com/teorth/optimizationproblems/pull/755) as the second.

For the Ramsey case, Lean proves a reduction. The particular instance still depends on Iqbal’s C and Python verifiers. Both passed. Allow about two hours to repeat this check from [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results).

```sh
results/17a-verify-iqbal-ramsey/verify.sh
```

## A further replay published on 16 December

Pan Arabica Systems credits Codex (Ada Folio) with the proof and Lean formalization of 6/11* under Andre N.’s direction. The proof establishes Turcotte’s I11 inequality on sparse linear F7-free 3-graphs and builds on Ouahchi’s Lean development. According to Pan Arabica Systems' README, the project curated by Cinna Davis and GPT Astra posted a parallel I11 argument on 12 December. Erdős Problem a Day had already independently rebuilt the proof before our replay.

On 15 December UTC we checked the definitions and replayed four statements with Lean’s default kernel, nanoda and con-ron. We published [our replay](https://github.com/fortunto2/erdos-757-sidon45/releases/tag/v1.10.0) on 16 December. Tao merged [PR #916](https://github.com/teorth/optimizationproblems/pull/916) at 09:04 UTC. The table lists 6/11*. See [[erdos-757-independent-verification]] for the finite cases.
