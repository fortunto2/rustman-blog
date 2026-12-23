---
type: concept
title: "A census of sparse F7-free triple systems"
description: "The public dataset counts 2,602,464 connected triple systems on at most 13 vertices and records minimum transversal sizes for all but the single edge."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
github: fortunto2/discovery-lab-results
index_line: "Class C census: dataset 25184124, note hexagon:2612.04017 / Zenodo 25217020 (18 Dec). 2,602,464 connected systems through 13 vertices including the single edge, τ recorded for 2,602,463. Six J13 equality cases, ten more on 17 vertices."
cover_number: "2,602,464"
cover_label: "Connected triple systems"
cover: https://rustman.org/covers/work-f7-free-census.webp
updated: 2026-12-24
---

# A census of sparse F7-free triple systems

How many points must you mark to touch every triple in a collection? The smallest possible number is the **transversal number**, written τ. For example, if all triples share one point, marking that point suffices. For any choice of marks that hits every triple, the unmarked points contain no complete triple.

A [three-page note](https://hexagonmath.org/2612.04017) of 18 December 2026 describes the census ([Zenodo copy](https://doi.org/10.5281/zenodo.25217020)); cite it for the statement and the dataset for individual records.

This is useful in [[erdos-757-independent-verification]]. The triples represent three-term arithmetic progressions. Their complement after a minimum set of marks gives a largest Sidon subset in that setting.

## What the census counts

The [14 December 2026 dataset](https://doi.org/10.5281/zenodo.25184124) lists all connected systems with at most 13 vertices in what H. Turcotte calls class C. They are linear systems of triples (two triples share at most one vertex) that are sparse, meaning every k ≥ 2 vertices span at most k − 2 triples, and that exclude the configuration F7. To obtain F7, start with the nine points of the affine plane over the field of three elements. Remove two points and keep the lines that still contain three points. The census works with abstract incidence patterns. A row alone says nothing about whether real numbers can realize the pattern.

The census counts **2,602,464** systems up to relabelling, including the single edge. The files record τ for the other 2,602,463. Six connected systems through 13 vertices attain equality in our proposed J13 inequality. A separate list of 16 equality cases includes those six and ten more on 17 vertices. With the announcement we [published 18 tight examples](https://github.com/fortunto2/erdos-757-sidon45/releases/tag/v1.6.0) (16 of them in class C) and a verifier. This is evidence about small cases. Our J13 announcement made no claim of a general bound.

## Check the census

From [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) run

```sh
results/5b-census-class-c/verify.sh --full
```

The full pass checks membership, recomputes τ by brute force and checks canonical forms with nauty. Install `genbg` for the separate completeness check through 13 vertices. The quick pass limits the graph checks to nine edges and the completeness check to eleven vertices.

The independent computations in the package are ours. I have no outside validation of the full census to cite. See [[math-with-agents]] for how the conjecture fared.
