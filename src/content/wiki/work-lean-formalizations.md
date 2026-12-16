---
type: concept
title: "Which Romanoff bounds does Lean prove?"
description: "Two Lean 4 projects check 25 theorem statements, including a base-two upper density bound of 0.4925."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/romanoff-profile-lean
index_line: "9 Romanoff and 16 general-base statements. Palomar pending for both. Stronger decimals outside Lean."
cover_number: "0.4925"
cover_label: "Lean upper bound"
cover: https://rustman.org/covers/work-lean-formalizations.webp
---

# Which Romanoff bounds does Lean prove?

Lean can check a theorem about a calculation without running the largest instance of that calculation. This distinction matters for [[work-romanoff-c45]]. The bound **0.4925** has a kernel-checked proof. The stronger **0.48926165** depends on a separate numerical certificate.

## Nine statements for base two

[romanoff-profile-lean](https://github.com/fortunto2/romanoff-profile-lean) proves how restrictions modulo primes give an upper bound on density. It uses the prime number theorem in arithmetic progressions. It connects the residue conditions to a model of shifts and proves the averaging identity that lets us keep an exact profile of the base calculation.

The project also checks a particular obstruction giving 0.4925. Habsieger and Roblot’s 2006 bound of 0.490941 is already stronger. The reason to cite 0.4925 here is that a reader can inspect the entire formal argument for that value. The [Zenodo software record](https://doi.org/10.5281/zenodo.25238124) collects the versions.

## Sixteen statements for other bases

[pbk-profile-lean](https://github.com/fortunto2/pbk-profile-lean) covers the finite part of Theorem 1, Theorem 2 and its converses, Lemma 3 and a conditional Corollary 4 of [[work-pbk-density]]. A reader applying Corollary 4 to a particular base must still establish its hypotheses for that base. The numerical replay supplies a separate way to inspect the calculations for each of the five bases. The [archived software](https://doi.org/10.5281/zenodo.25238122) supplies no formal proof of the five decimal bounds.

## Rerun the checks

In either repository start with

```sh
lake build
```

In the general-base repository `lake env lean Audit.lean` lists the axioms. The comparison checks used Lean’s default kernel, nanoda and con-ron. These are software checks. Both submissions passed preflight on 15 December 2026 and both [[venue-palomar]] registrations remain pending as of 16 December. There is no registry approval to cite for either project.
