---
type: concept
title: "Open Problems Lab and priority for the Sidon computations"
description: "Earlier Open Problems Lab claims changed how we credited the computations at 25 and 29 points."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "OPL claims 757-12 through 757-14, 29–30 Nov 2026. Credit added to Tao PR #570 on 6 Dec."
cover_number: "757-14"
cover_label: "OPL claim"
cover: https://rustman.org/covers/venue-open-problems-lab.webp
---

# Open Problems Lab and priority for the Sidon computations

[Open Problems Lab](https://github.com/kyleglsn22-spec/open-problems-lab), or OPL, records mathematical claims in a public GitHub repository. A claim number lets another author identify a particular result within a project that covers several parts of one problem. For us the repository served as a source of prior work.

## What changed on 6 December

Our 4 December 2026 release reported f(25) = 15 for [[venue-erdosproblems]]. We initially described it as new. A subsequent review found earlier computations by H. Turcotte dated 27 October. It also found OPL claims 757-12 through 757-14, dated 29 and 30 November.

OPL claim 757-12 reported f(25) = 15 conditional on Turcotte’s inequality. Claim 757-13 established the inequality through 28 points, removing that condition and covering f(27) = 16. Together with Gill’s 30-point example, claim 757-14 implies f(29) = 17 without stating it explicitly. Turcotte had computed f(25) and f(29) on 27 October. Our search provides a third computation at 25 and 27 points and a partial check at 29.

## Where we filed the correction

We cited OPL as [OPL26b] in [our contribution to Tao’s project](https://github.com/teorth/optimizationproblems/pull/570) on 6 December and corrected the [paper](https://doi.org/10.5281/zenodo.25139833). Our public submission was the credit correction in Tao’s project. Its numbered entries let us give credit in the venues where we had made the original claim.

[[erdos-757-independent-verification]] explains the missing build history at 29 points. [[work-six-replays]] covers a later proof that applies at every size.
