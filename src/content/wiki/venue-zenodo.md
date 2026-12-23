---
type: concept
title: "Citing the mathematics on Zenodo"
description: "Zenodo gives the paper, software and data separate identifiers so readers can recover the version behind a claim."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "C45 paper 25206004, code concept 24796676 (v1.6.0 = 25341235). Sidon paper v6 25139833, census data 25184124, census note 25217020, replays v3 25395985, methods paper 25395773."
cover_number: "29"
cover_label: "Pages in the archived survey"
cover: https://rustman.org/covers/venue-zenodo.webp
updated: 2026-12-24
---

# Citing the mathematics on Zenodo

A paper, the software used to compute a number and the resulting dataset answer different questions. Zenodo lets us archive each separately. A DOI identifies the record a reader should retrieve, even when the development repository has moved on.

## How we deposit the work

For [Romanoff’s constant](https://doi.org/10.5281/zenodo.25206004) we deposited the PDF and the source archive in December 2026. We linked the record to the identical [[venue-hexagon]] paper and to the software that supplies the certificates. The paper DOI is **10.5281/zenodo.25206004**. The software has a separate identifier covering its versions, 10.5281/zenodo.24796676.

For software we also archive tagged releases. A version DOI picks out a particular release. The concept DOI groups the releases together. For example, the [first release of SuperDuperComputer](https://doi.org/10.5281/zenodo.25141249) preserves the original code, while the [technical note](https://doi.org/10.5281/zenodo.25156977) includes the evaluation log. Use the first to recover the program and the second to read about the measurement.

Three records appeared on 18 December: [replays, version 3](https://doi.org/10.5281/zenodo.25395985), which corrects version 2; the [census note](https://doi.org/10.5281/zenodo.25217020); and a [paper on checkers and paired critics](https://doi.org/10.5281/zenodo.25395773).

## Why keep the versions separate?

The [sixth version of the small-set paper](https://doi.org/10.5281/zenodo.25139833) corrects a statement in version five about Iqbal’s result. A citation to that precise version lets another reader check the correction.

The [29-page survey](https://doi.org/10.5281/zenodo.25238236) and the [F7-free census](https://doi.org/10.5281/zenodo.25184124) illustrate a different choice. Cite the former for a comparison of published estimates and the latter for individual graph records. The rerun instructions are in [[work-romanoff-survey]] and [[work-f7-free-census]].
