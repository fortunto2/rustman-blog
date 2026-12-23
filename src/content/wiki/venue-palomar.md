---
type: concept
title: "Registering Lean proofs on Palomar"
description: "Two Romanoff formalizations were registered on the Palomar proof registry on 18 December 2026."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "Palomar registered 18 Dec 2026, trust high: PALOMAR-2026-12-18-000102 romanoff-profile-lean @6e2dc14 (not v1.1.2), -000185 pbk-profile-lean @75651cd = v1.0.2."
cover_number: "2"
cover_label: "Registered entries"
cover: https://rustman.org/covers/venue-palomar.webp
updated: 2026-12-24
---

# Registering Lean proofs on Palomar

Palomar is a registry for formal proofs. A useful question for a reader is whether the theorem proved by the code says exactly what the submitted statement promises. A successful build by itself only tells us that Lean accepted the code it saw.

## What was registered

We submitted two GitHub repositories as maintainers on 15 December 2026, and both were registered on 18 December with trust level “high”. Each entry is pinned to a commit. The challenge file supplies statements for comparison against the proofs.

| Public source | Registry entry | Pinned commit | Statements |
|---|---|---|---:|
| [romanoff-profile-lean](https://github.com/fortunto2/romanoff-profile-lean) | [PALOMAR-2026-12-18-000102](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-18-000102&version=1) | `6e2dc14` | 9 |
| [pbk-profile-lean](https://github.com/fortunto2/pbk-profile-lean) | [PALOMAR-2026-12-18-000185](https://palomar-registry.org/entry.html?id=PALOMAR-2026-12-18-000185&version=1) | `75651cd` (v1.0.2) | 16 |

The base-two entry is pinned to an earlier commit than the v1.1.2 release. Cite the commit in the entry when you mean the registered code.

## What can be checked today

The first project compares nine statements, including a density bound of 0.4925. The second compares sixteen statements for other bases. Readers can build the repositories and inspect the hypotheses. [[work-lean-formalizations]] gives the commands and separates the formal statements from the stronger numerical estimates. For how the separate computations enter the paper, see [[work-romanoff-c45]].
