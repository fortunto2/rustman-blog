---
type: concept
title: "Erdős #757 and the smallest sets below 4/7"
description: "We independently verified H. Turcotte’s results through 27 points, including f(25) = 15 and f(27) = 16, with a partial check at 29."
updated: 2026-12-16
cover_number: "27"
cover_label: "Points verified through"
created: 2026-12-03
tags: [agents, research, math, erdos, verification, publishing, priority]
publish: true
feed: true
github: fortunto2/erdos-757-sidon45
related: [math-autoresearch-competitions]
index_line: "Erdős #757, Zenodo 25139833 v6. Turcotte first, OPL also earlier at 25. Independent through 27, 4,568 + 562 final classes. Only partial at 29."
cover: https://rustman.org/covers/erdos-757-independent-verification.webp
---

# Erdős #757 and the smallest sets below 4/7

**Correction, 16 December 2026.** I called f(25) = 15 new on 4 December and f(29) = 17 new on 5 December. H. Turcotte had computed both on 27 October. Tao merged [PR #557](https://github.com/teorth/optimizationproblems/pull/557) crediting us for both values. [PR #570](https://github.com/teorth/optimizationproblems/pull/570) corrected the credit. Turcotte has priority for the small cases, including f(27) = 16. Claims 757-12 and 757-13 from [[venue-open-problems-lab]] covered 25 and 27 points before us. Our independent verification through 27 points gives a third computation at 25 and 27. Our check at 29 remains partial.

## What the numbers mean

In a (4,5)-set every four real numbers determine at least five distinct positive differences. A Sidon subset has distinct pairwise sums, allowing a point to be added to itself. Write f(n) for the smallest size of a largest Sidon subset across all such n-point sets. How small can n be before f(n)/n drops below 4/7?

We verified that **no set through 27 points** goes below that threshold. At 25 and 27 points the minimum sizes are 15 and 16. At 29 our run agreed with the earlier value 17, but levels 1 through 26 and most of level 27 came from a build whose source was not kept. We cannot claim a full independent check there. K. Gill’s 30-point example has a largest Sidon subset of size 17.

## Repeat the final stage

From [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) run

```sh
results/5b-erdos757-small-n/verify.sh
```

The script checks witnesses and tests 4,568 final classes at 25 points and 562 at 27. It takes about two minutes and assumes the enumerations are complete. The [source repository](https://github.com/fortunto2/erdos-757-sidon45) documents the longer searches. At 27 points the build behind every level (1–23 once, 24–27 in both runs) was not recorded by commit or hash. No second implementation checked any level of the run without the max-flow filter.

Cite the [corrected paper, version 6](https://doi.org/10.5281/zenodo.25139833). The [Hexagon entry](https://hexagonmath.org/abs/2612.01492) is an earlier version. See [Tao’s page 5b](https://teorth.github.io/optimizationproblems/constants/5b.html) and [[work-six-replays]] for the bounds that apply at every size. The original experiment appears in [[math-autoresearch-competitions]] and the wider project in [[math-with-agents]].

## How the search works

Claude Code agents designed and ran the searches under my direction. Separate agents reviewed the computations.

**1. Evolution and SAT: dead ends, in one evening.** ShinkaEvolve (LLM-driven code evolution)
ran 8 generations targeting n = 15 and 17. No correct candidate improved on the 14-point seed's 4/7.
Reading the Ma–Tang paper the next morning showed why: at those sizes 4/7 cannot be beaten.
Then SAT:
a model with CaDiCaL through `python-sat` found a new 14-point set in 13 s. At n = 16 and 18 it
found no model in 6 minutes, and cube-splitting it 7 ways found none in 25. OR-Tools CP-SAT on
an integer model could not even reproduce the n = 14 control in 600 s.

**2. The reduction that made it finite.** We use Ma and Tang's reduction to progression hypergraphs; the excluded configuration F7 goes back to Gyárfás and Lehel (1995).
Take the three-term progressions of the set as triples (a 3-uniform hypergraph H). Then:

- the largest Sidon subset is the independence number α(H) = n − τ(H), where τ is the
  minimum transversal;
- H is linear (two triples share at most one point);
- every point is the middle of at most one progression, so m ≤ n − 2;
- H contains no F7 (the affine plane AG(2,3) minus two points; it is *not* the Fano plane,
  a mislabel the review agent caught).

Henning–Yeo then gives 17τ ≤ 5n + 3m. That bound leaves only five shapes up to n = 24, and it
also caps the maximum degree of any vertex (Δ ≤ 4 to 6). So the search is over abstract
hypergraphs, not over sets of numbers.

**3. Realisability is a rank test.** Given H and a choice of middle for each progression, the
equations x_a + x_c = 2x_b span a row space W. A real set with exactly this progression pattern
exists iff none of the forbidden linear forms lies in W:

- x_u − x_v, so that points are distinct;
- x_a + x_c − 2x_b for a non-edge, so that there is no extra progression;
- x_a + x_d − x_b − x_c, so that the set is weak Sidon.

This replaces an integer search (with its arbitrary diameter cap) by exact linear algebra over
ℚ. Known-answer controls: F7 is realisable for 0 of its 54 middle choices, Fano 0 of 24, Pasch
24 of 30.

**4. Enumeration by deletion chains.** Build hypergraphs vertex by vertex, keeping one copy per
isomorphism class (canonical forms from **nauty**, C++). The completeness argument: delete
vertices in a fixed order from the target, and every intermediate hypergraph is again the
progression pattern of a subset, so it passes all the filters.

- *Minimum-degree chain* (n = 16): always delete a vertex of degree ≤ 2, which exists because
  3m < 3n. Level sizes were 121k / 2.5M / 33M / 6.5M / **2** at k = 12…16, about 5 minutes on
  6 cores. Both survivors failed the rank test. At n = 18 this chain exploded to 65M classes at
  level 14. From a sample of 1,001 roots we estimated about 300 core-hours for the remaining
  search. The parallel run was much slower per root, so we stopped it after eight hours.
- *Maximum-degree chain* (n = 18…23): delete a vertex of maximum degree instead. The new vertex
  must then have degree ≥ every existing degree, and the target's edge count fixes a window
  for m at each level. n = 18 shrank to 41 / 280 / 250 / 80 / 3 classes at k = 14…18 and
  finished in seconds. n = 23 was the big one: 12M classes at level 21, about 5 hours on
  6 workers.
- τ is checked incrementally. If the parent already meets its bound, nothing changes. If it is
  one short, the child meets it iff no minimum transversal of the parent hits all the new pairs.

**5. Killing 86,094 classes at n = 23.** Trying every middle assignment costs up to 253,440 per
class. Instead, a DFS fixes one middle at a time and prunes as soon as a forbidden form enters
the span. Forms are screened modulo the prime 2⁶¹ − 1, and every prune is confirmed by an exact
fraction-free (Bareiss) rank computation, so a modular collision cannot fake a kill. Result:
15.6M exact checks, 0 modular false alarms, 0 realisable classes, about 5 minutes on 4 cores.

**6. The bug, and the second generator.** The first n = 23 run reported zero classes at the top
level. A review agent found that the hypergraph struct held 18 edges (`e[18]`) and the top
levels need up to 21, so writes past the array hid every survivor. With the fix there were
86,094 classes; they still died in step 5, but "zero" had been an accident. So the last steps
were re-run with an independent generator that shares no code: its own canonical form
(colour refinement + individualisation, no nauty), its own matching enumeration and transversal
search, and τ re-checked by branch-and-bound. It reproduced every level exactly, except the
20 → 21 step, which was stopped after ten hours.

**Tricks that paid off**

| Trick | Effect |
|---|---|
| Read the paper before evolving code | would have saved the wasted ShinkaEvolve runs at n = 15, 17 |
| Henning–Yeo degree cap pushed into the chain | prunes whole branches before canonicalisation |
| Max-degree instead of min-degree deletion | n = 18 finished in seconds after the minimum-degree search stalled |
| Rank test instead of integer search | no diameter cap, exact, milliseconds per assignment |
| Mod-p screen + exact confirm | fast and still exact |
| Known-answer controls at every stage (Ma–Tang set, F7, Fano, Pasch, n = 14 recount) | each new tool shown to find a known non-zero first |
| A separate "scientist" agent for reviews, a separate generator for checks | caught the F7 mislabel and the overflow |

## The 25-point check

The maximum-degree chain used τ = 11 and between 21 and 23 edges.

| k | 21 | 22 | 23 | 24 | 25 |
|---|---|---|---|---|---|
| classes | 714,576 | 2,433,913 | 17,446,802 | 623,172 | **4,568** |

None of the 4,568 is realisable, so **no 25-point (4,5)-set has Sidon ratio below 4/7, and
f(25) = 15** (an explicit 25-point set with h = 15 gives the other side).

We checked the 25-point calculation three ways.

- A review agent found that a dead worker would have been invisible (the parent ignored exit
  codes), so the whole chain ran a second time on another machine with a different work split
  and worker checks: levels 21 to 24 and the final list came out **byte-identical**.
- An independent generator (no nauty, own canonical form) reproduced the last step exactly.
- The exhaustive FLINT test agreed on the 19 odd classes and on 300 random ones.
