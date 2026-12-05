---
type: concept
title: "Erdős #757: we got there second, and why the paper is still worth writing"
description: "An agent-run proof that no (4,5)-set beats 4/7 below 25 points, the discovery that another agent-run project had the same result three days earlier, the rewrite as an independent verification, and then the first new value: f(25) = 15."
created: 2026-12-03
tags: [agents, research, math, erdos, verification, publishing, priority]
publish: true
feed: true
github: fortunto2/erdos-757-sidon45
related: [math-autoresearch-competitions]
index_line: "Write-up 2026-12-03: Erdős #757 paper. Our proof that no (4,5)-set has Sidon ratio below 4/7 on fewer than 25 points (n=16..23 excluded by nauty enumeration + exact rank test, 86,094 classes at n=23, second generator) turned out to be second: H. Turcotte's agent-run repo hturcotte1/Erdos-757 had it on 17-20 Oct, we started 19 Oct. Reframed as independent verification (v1.2.2, DOI 10.5281/zenodo.23494596), Tao PR #534 credits him first, 30-point set credited to Gill. New and ours: 9 hypergraph types at n=14. Lesson: search GitHub and Zenodo, not only arXiv, before saying 'first'. Update 2026-12-04: f(25) = 15, new and first (4,568 classes, none realisable; chain run twice byte-identically; v1.3.0)"
cover: https://rustman.org/covers/erdos-757-independent-verification.webp
---

# Erdős #757: we got there second

This is the follow-up to [[math-autoresearch-competitions]], where #757 was one of three results
from six weeks of agents on open math problems. Here is what happened when I turned it into a paper.

## The problem in one paragraph

A set of real numbers is a (4,5)-set if every four of its points have at least five distinct
differences. Erdős asked how large a Sidon subset (all pairwise sums distinct) such a set must
contain. The answer is a constant c between 9/17 and 4/7 (Ma and Tang, 2026), and 5/9 is the
current best upper bound (an anonymous self-similar construction, October 2026). The question
I took: how small can a set be that goes below 4/7?

## What the agents proved

No (4,5)-set with Sidon ratio below 4/7 has fewer than 25 points. The Henning–Yeo transversal
bound leaves five candidate shapes up to 24 points: (16,9), (18,10), (20,11), (22,12), (23,13).
Each is excluded by:

1. enumerating every candidate progression hypergraph up to isomorphism (nauty, along a
   deletion chain ordered by vertex degree);
2. testing each one exactly over ℚ: can it be the progression pattern of real numbers at all?

At n = 23 the chain leaves 86,094 hypergraph classes and none is realisable. A second generator
with no shared code (own canonical form, own transversal search) reproduced every level but one.
Separately: every 14-point set at the 4/7 boundary has exactly 12 progressions, in one of
**9 hypergraph types**. Code, data and logs: [erdos-757-sidon45](https://github.com/fortunto2/erdos-757-sidon45),
[doi:10.5281/zenodo.23494596](https://doi.org/10.5281/zenodo.23494596).

**Read the paper:** [PDF, 6 pages](https://github.com/fortunto2/erdos-757-sidon45/blob/v1.2.2/paper/main.pdf)
([LaTeX source](https://github.com/fortunto2/erdos-757-sidon45/blob/v1.2.2/paper/main.tex));
cite it by the DOI above, which always points to the latest version.

## How the search works

Everything ran on one MacBook (Apple M5, 6 to 8 cores) with Claude Code agents writing and
running the code. The steps below are in the order they were tried, dead ends included.

**1. Evolution and SAT: dead ends, in one evening.** ShinkaEvolve (LLM-driven code evolution)
ran 8 generations at n = 15 and 17. Every correct candidate scored exactly 4/7. Reading the
Ma–Tang paper the next morning showed why: at those sizes 4/7 cannot be beaten. Then SAT:
a model with CaDiCaL through `python-sat` found a new 14-point set in 13 s. At n = 16 and 18 it
found no model in 6 minutes, and cube-splitting it 7 ways found none in 25. OR-Tools CP-SAT on
an integer model could not even reproduce the n = 14 control in 600 s.

**2. The reduction that made it finite.** Ma and Tang turn the question into hypergraphs.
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
  level 14, about 300 core-hours.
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
| Max-degree instead of min-degree deletion | n = 18 from ~300 core-hours to seconds |
| Rank test instead of integer search | no diameter cap, exact, milliseconds per assignment |
| Mod-p screen + exact confirm | fast and still exact |
| Known-answer controls at every stage (Ma–Tang set, F7, Fano, Pasch, n = 14 recount) | each new tool shown to find a known non-zero first |
| A separate "scientist" agent for reviews, a separate generator for checks | caught the F7 mislabel and the overflow |

A side experiment (PatternBoost-style: simulated annealing over progression designs, plus a
small transformer trained on torch-MPS) found 29 new 29-point sets with h = 17, but never h = 16
(16/29 would beat 5/9).

## Then the literature check

On the day I was preparing the journal submission, a search of Zenodo for "757 Sidon" turned up
three preprints from late November. One of them, by J. Clark, had a correction: the values were
first established in a GitHub repository, [hturcotte1/Erdos-757](https://github.com/hturcotte1/Erdos-757).

That repository is the same kind of project as mine: a Claude agent running for days under a
goal, with referee subagents and a frozen verifier. The timeline:

| Date (Oct 2026) | H. Turcotte | Us |
|---|---|---|
| 13 | repo created, agent starts | |
| 17 | f(16), f(18), f(20), f(22) certified | |
| 19 | | first commit on #757, evening |
| 20 | f(23) = 14 certified: nothing below 4/7 under 25 points | (16,9) excluded, Zenodo DOI |
| 21 | | n = 18…23 excluded, same conclusion |

So it was not a delay in publishing. He started six days before me and finished first. His
method is different: an induction on the inequality 11τ ≤ 3n + 2m over "window cells", not a
search over all hypergraphs. The same week, K. Gill posted a 30-point set below 4/7 (five days
before the preprint I had been crediting for it).

## What changed

- **Paper:** retitled "an independent computer-assisted verification". Turcotte credited for
  the theorem and the 25-point corollary, Clark for a short hand proof of three cases, Gill for
  the 30-point set. The 9-type classification stays as ours.
- **Repo and Zenodo:** release v1.2.2 with the same framing in README and CITATION.cff.
- **Tao's C_5b page:** the open [PR #534](https://github.com/teorth/optimizationproblems/pull/534)
  now names Turcotte first and lists ours as a check.

Is a second proof worth a paper? For results that rest on a large computation, yes: two
unrelated methods agreeing is the main safeguard against a bug. My own n = 23 run once returned
zero classes because of an array overflow, and only a review caught it. That is the argument
the paper now makes.

## The lesson

My prior-work check covered arXiv, Tao's page and the arena forum. It missed GitHub and Zenodo,
which is exactly where agent-run projects publish first: they produce certificates and repos,
not arXiv papers. Before writing "first" or "smallest known", search the problem number on
GitHub (repos and code), Zenodo and the problem's own sites, on the day of publishing.
This is now a rule in the paper skill of [[project-solo-factory]].

## Update 4 Dec 2026: f(25) = 15, and this time we are first

The first size nobody had closed was n = 25. A Claude Science prior-work pass the evening before
found nothing on it, and that n = 26, 27, 28 were already out (Henning–Yeo arithmetic for 26 and
28, Turcotte's f(27) = 16 for 27). So 25 and 29 were the only open sizes below the 30-point sets.

The same max-degree chain, now on a rented 78-thread machine (Vast.ai, $0.34/h), with τ = 11 and
m between 21 and 23:

| k | 21 | 22 | 23 | 24 | 25 |
|---|---|---|---|---|---|
| classes | 714,576 | 2,433,913 | 17,446,802 | 623,172 | **4,568** |

None of the 4,568 is realisable, so **no 25-point (4,5)-set has Sidon ratio below 4/7, and
f(25) = 15** (an explicit 25-point set with h = 15 gives the other side).

What it took to trust it, after October:
- a review agent found that a dead worker would have been invisible (the parent ignored exit
  codes), so the whole chain ran a second time on another machine with a different work split
  and worker checks: levels 21 to 24 and the final list came out **byte-identical**;
- an independent generator (no nauty, own canonical form) reproduced the last step exactly;
- the exhaustive FLINT test agreed on the 19 odd classes and on 300 random ones;
- before calling it new, GitHub and Zenodo were searched again the same morning.

The run itself broke three times: one worker got a parent with a huge fan-out while 77 sat idle
(fixed by splitting each parent into 16 parts handed out from a shared counter), the parent
merge was single-threaded (k-way merge of sorted shards), and at n = 27 one task alone filled a
64 GB machine (dedup inside the generator). Each fix was checked against the known level counts
of n = 20 and 22 before going back on the box.

Paper v1.3 and data: [release v1.3.0](https://github.com/fortunto2/erdos-757-sidon45/releases/tag/v1.3.0),
[PDF](https://github.com/fortunto2/erdos-757-sidon45/blob/v1.3.0/paper/main.pdf).

## Still open

n = 29 (h = 16), now running. If it closes, and our own n = 27 run confirms Turcotte's
f(27) = 16, the smallest (4,5)-set with Sidon ratio below 4/7 has exactly 30 points.
