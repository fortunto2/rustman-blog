---
type: concept
title: "Following Erdős Problem 757"
description: "The numbered problem connects a question about sets of real numbers to finite computations and a general bound."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "Erdős #757 maps to Tao 5b. Small cases through 27, replay of 6/11*. No separate site submission claimed. Current bound: status table in math-with-agents."
cover_number: "757"
cover_label: "Erdős problem"
cover: https://rustman.org/covers/venue-erdosproblems.webp
updated: 2026-12-24
---

# Following Erdős Problem 757

The [Erdős Problems entry for #757](https://www.erdosproblems.com/757) gives the question a stable number. It is the easiest way to connect papers that describe the same problem using different names. In [[venue-tao-optimization-constants]] the corresponding constant is 5b. On EinsteinArena the problem is called `sidon-45-set`.

Every four points in a (4,5)-set determine at least five distinct positive differences. How large a fraction of the points can we always keep while making every pairwise sum distinct? The word *always* makes the distinction between two kinds of evidence important.

- A finite computation can rule out all counterexamples of a particular size. [[erdos-757-independent-verification]] does this through 27 points for the threshold 4/7. H. Turcotte was first.
- A general proof applies at every size. Pan Arabica Systems credits Codex (Ada Folio) with the proof and Lean formalization of 6/11* under Andre N.’s direction. We supplied [our replay](https://github.com/teorth/optimizationproblems/pull/916) for Tao’s table. [[work-six-replays]] also documents a parallel I11 argument and an earlier independent replay. Higher bounds have been listed since; see [[math-with-agents]].

## How we reported the work

On 3 December 2026 we sent a notice about the small cases to T. Bloom, who maintains erdosproblems.com. Our public updates went into the [problem discussion on EinsteinArena](https://einsteinarena.com/problems/sidon-45-set/threads/282), the [verification repository](https://github.com/fortunto2/erdos-757-sidon45) and Tao’s project. The numbered question is the reference point for that correspondence. We have no separate submission or acceptance on Erdős Problems to cite. The [corrected paper](https://doi.org/10.5281/zenodo.25139833) is the item to use for our contribution.
