---
type: concept
title: "SuperDuperComputer and the Romanoff calculation"
description: "SuperDuperComputer distributed the Romanoff lower-bound calculation and checked each worker against a known answer."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/superdupercomputer
index_line: "duper, Zenodo note 25156977 and software 25141249. Leases, known answers and 32,768 C45 cells. Windows workers use WSL."
cover_number: "32,768"
cover_label: "Romanoff cells"
cover: https://rustman.org/covers/work-superdupercomputer.webp
---

# SuperDuperComputer and the Romanoff calculation

Our Romanoff lower bound depended on the contributions of **32,768 cells**. If a computer disappears halfway through a calculation, a missing contribution can look like a zero. How do we know which work finished?

We used a pool of ordinary computers the family already owns (macOS, Linux, Windows) plus rented cloud CPU boxes when needed. [SuperDuperComputer](https://github.com/fortunto2/superdupercomputer) distributes independent jobs. The same program, `duper`, can run the queue or request work from it. Windows workers run the Linux binary through WSL.

## What happens to a job

The coordinator records the binary for each platform by its SHA-256 digest. Before a worker takes real work it runs a small example with a known answer. That catches a broken installation even when the program starts successfully.

A worker borrows a job for a fixed period. While working it renews that lease. If contact stops, the default lease expires after 120 seconds and the job returns to the queue. This makes it possible to finish a batch even when a worker leaves.

The pool computed the R₀ tail, weights, final cells and evaluator for [[work-romanoff-c45]]. L. Eriksson later [replayed the lower certificate](https://github.com/teorth/optimizationproblems/pull/804) independently. His check concerns the mathematical output. It gives no independent benchmark of the scheduler.

## Try the public example

The [four-page technical note](https://doi.org/10.5281/zenodo.25156977) includes the evaluation log. The [first archived release](https://doi.org/10.5281/zenodo.25141249) dates from 13 December 2026. From the repository root, with Rust installed, run the end-to-end evaluation.

```sh
./eval.sh
```

The example uses prime counting, where the answer is known. The public workspace also includes Romanoff code. To check the published numbers directly use the certificate commands in [[work-romanoff-c45]] and [[work-pbk-density]].
