---
type: concept
title: "Submitting Lean proofs to Palomar"
description: "We requested registration for two Romanoff formalizations on 15 December 2026 (UTC)."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "Palomar registration requested 15 December 2026 (UTC) for romanoff-profile-lean v1.1.2 (fnj7ilhwijv8, 9 statements) and pbk-profile-lean v1.0.2 (z25g50e5sn6c, 16 statements)."
cover_number: "2"
cover_label: "Registrations pending"
cover: https://rustman.org/covers/venue-palomar.webp
---

# Submitting Lean proofs to Palomar

Palomar is a registry for formal proofs. A useful question for a reader is whether the theorem proved by the code says exactly what the submitted statement promises. A successful build by itself only tells us that Lean accepted the code it saw.

## What we submitted

We submitted two GitHub repositories as maintainers on 15 December 2026. Each submission identifies a specific revision. The challenge file supplies statements for comparison against the proofs. In the base-two project Palomar compiles the challenge on its own, which is why the submitted version puts it in a single file.

| Public source | Submitted version | Statements | Submission ID |
|---|---|---:|---|
| [romanoff-profile-lean](https://github.com/fortunto2/romanoff-profile-lean) | v1.1.2 | 9 | `fnj7ilhwijv8` |
| [pbk-profile-lean](https://github.com/fortunto2/pbk-profile-lean) | v1.0.2 | 16 | `z25g50e5sn6c` |

We withdrew the earlier romanoff-profile-lean submission (`n27u39of7zxe`). The new pbk-profile-lean submission supersedes `hgdbm5vrr4qk`.

Both reviews came back without blocking issues, and registration was requested on 15 December 2026 (UTC). **Both registrations are pending as of 16 December 2026.** The links lead to the submitted projects. There is no public registration number to cite for either one.

## What can be checked today

The first project compares nine statements, including a density bound of 0.4925. The second compares sixteen statements for other bases. Readers can build the repositories and inspect the hypotheses while the registrations are pending. [[work-lean-formalizations]] gives the commands and separates the formal statements from the stronger numerical estimates. For how the separate computations enter the paper, see [[work-romanoff-c45]].
