---
type: concept
title: "Which Romanoff bounds does Lean prove?"
description: "Two Lean 4 projects check 25 theorem statements, including a base-two upper density bound of 0.4925."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/romanoff-profile-lean
index_line: "9 Romanoff and 16 general-base statements. Palomar registered 18 Dec 2026, trust high: -000102 romanoff-profile-lean @6e2dc14 (not v1.1.2), -000185 pbk-profile-lean @75651cd = v1.0.2. Stronger decimals outside Lean. G. Du: conditional Lean lower bound 0.10834 (21 Dec)."
cover_number: "0.4925"
cover_label: "Lean upper bound"
cover: https://rustman.org/covers/work-lean-formalizations.webp
updated: 2026-12-24
---

# Which Romanoff bounds does Lean prove?

Lean can check a theorem about a calculation without running the largest instance of that calculation. This distinction matters for [[work-romanoff-c45]]. The bound **0.4925** has a kernel-checked proof. The stronger numerical bounds, such as our **0.4892527**, depend on separate certificates.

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

In the general-base repository `lake env lean Audit.lean` lists the axioms. The comparison checks used Lean’s default kernel, nanoda and con-ron. These are software checks.

## Registered on Palomar

Palomar is a registry for formal proofs. A successful build only says that Lean accepted the code it saw; a registry entry also carries a challenge file, so a reader can compare what was promised with what was proved. We submitted both repositories, as their maintainers, on 15 December 2026 and they were registered on 18 December, trust level “high”.

| Repository | Entry | Pinned commit | Statements |
|---|---|---|---:|
| romanoff-profile-lean | [PALOMAR-2026-12-18-000102](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-18-000102&version=1) | `6e2dc14`, earlier than the v1.1.2 release | 9 |
| pbk-profile-lean | [PALOMAR-2026-12-18-000185](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-18-000185&version=1) | `75651cd` (v1.0.2) | 16 |

Cite the commit in the entry when you mean the registered code.

On the lower side, G. Du registered a conditional Lean bound of 0.10834 on 21 December. It is weaker than the numerical lower bounds on Tao’s table.
