---
type: hub
title: "Doing mathematics with AI agents"
description: "Rustam Salavatov describes how agents helped bound Romanoff’s constant, verify small Sidon sets and replay other researchers’ proofs."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
feed: true
github: fortunto2/discovery-lab-results
index_line: "16 Dec 2026. C45 upper < 0.48926165*, lower ≥ 0.11140885*, Eriksson replay. Five bases, survey, Lean, #757, six replays plus a 6/11* check, census, compute and venues."
cover_number: "32,768"
cover_label: "Cells in the lower certificate"
cover: https://rustman.org/covers/math-with-agents.webp
---

# Doing mathematics with AI agents

On 16 December 2026, L. Eriksson reported a number in a [GitHub discussion](https://github.com/teorth/optimizationproblems/pull/804). He had run our certificate for the lower density of integers that are a prime plus a power of two. His result was **0.11140885461906357**. We had claimed 0.11140885.

The extra digits tell part of the story. Our Rust program and a separate Python evaluator also differed in their last digits. All three calculations supported the same published inequality. The method was Eriksson’s own. We had used it, with his 71-prime modulus, to improve his earlier estimate of 0.111362.

I’m Rustam Salavatov. Under my direction, AI agents designed searches, wrote code and proofs, ran computations and drafted the texts. Separate agents reviewed the work. Each Hexagon deposit declares that AI generated most of the text and that I checked it only in part. I take responsibility for the published results. My confidence rests on the certificates and independent replays.

| Question | Evidence |
|---|---|
| How common are primes plus powers of two? | Both bounds in [[work-romanoff-c45]] appear in Tao’s table. |
| What changes with the base? | [[work-pbk-density]] gives ten inequalities for five bases. |
| Can a reader recover published numbers? | [[work-romanoff-survey]] reports 13 matches in 16 finite checks. |
| How small can a Sidon subset be? | [[erdos-757-independent-verification]] checks results through 27 points. |
| How much can a proof assistant check? | [[work-lean-formalizations]] covers 25 statements across two projects. |

## Start with a question someone can check

The first experiments are in [[math-autoresearch-competitions]]. One produced a first-place score on [[venue-einsteinarena]] on 20 October. We started with Atris’s leading configuration of 842 unit vectors in twelve dimensions and used sequential linear programming to reduce their overlap. The platform could rank that answer immediately. A positive overlap still left the exact geometric question unanswered.

For subsequent work I wanted the computation itself to settle a mathematical statement. One useful form is an exclusion. List every possible counterexample, up to symmetries that preserve the question. Give a reason why each fails. Someone reviewing the argument now has two jobs. Did the list include every possibility? Does the reason for rejecting each entry hold?

A density bound poses a different problem. No matter how far we count, the fraction of integers we have seen could change later. We need an argument about all integers that reduces the question to a finite sum. Only then can a computation settle the inequality.

## What travels with the answer

A **certificate** is the data a reader needs to verify a claim. We try to keep it short enough that checking it costs less than finding it. For Romanoff’s constant the search can try different collections of primes. Once it finds a useful collection, a reader needs only the chosen primes, the counting rules and the evidence for the resulting sum.

```mermaid
flowchart LR
    A(["State the inequality"]):::human --> B{{"Search in Rust"}}:::key
    B --> C[/"Certificate"/]:::store
    C --> D{{"Separate evaluator"}}:::key
    D --> E(["Checked bound"]):::out
```

Take a number that might equal a prime plus a power of two. Subtract a power of two. If the difference is divisible by a small prime, it can itself be prime only in the exceptional case where it equals that prime. Congruences let us examine whole classes of numbers together. The upper calculation keeps track of which possibilities remain after these tests.

We extended A. LaVerdi’s construction using a 51-prime base and 17,792 units. The certificate retains the base profile modulo four for the 400 units with the largest contrast. It gave **upper density below 0.48926165**. The lower calculation, using Eriksson’s method, gave **lower density at least 0.11140885**. The two statements leave room between them. We have neither determined a common limit nor assumed one exists. [Tao’s table](https://teorth.github.io/optimizationproblems/constants/45a.html) marks both numerical bounds with asterisks. Eriksson independently replayed the lower certificate on 16 December.

A quick check from [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) takes about 30 seconds.

```sh
results/45a-romanoff-upper/verify.sh
```

It reads stored certificates, tries a case with a known answer, checks a lemma by brute force and adds the parts exactly. With `--full` it re-evaluates the bound in about an hour. A reader who doubts the stored intermediate values has a reason to spend the extra time.

## Where the computation ran

We used a pool of ordinary computers the family already owns (macOS, Linux, Windows) plus rented cloud CPU boxes when needed. [[work-superdupercomputer]] describes the queue. Before a worker gets a job, its program has to return the expected answer on a control problem. If it loses contact, another worker can take the unfinished job.

For the lower bound the pool handled the tail of a quantity called R₀, the weights, the final 32,768 cells and their evaluation. The certificate lets someone check the result without recreating that arrangement of computers. Eriksson’s rerun is a concrete example.

## Two critics and a formal proof

For release reviews we give the proposed result to two critics from different model families. We used OpenAI’s GPT-6.3 Astra alongside Claude Sonnet or Opus. If either finds a blocking issue, we revise the work and put it through another round. Both critics passed the lower certificate in round four. The first set of five general-base certificates took six rounds.

Agreement tells me when to put the work in front of readers. Mathematical confidence comes from what those readers can inspect. In particular, a program can run perfectly while checking a weaker statement than the one in the paper.

```mermaid
flowchart TD
    A[/"Proposed release"/]:::store --> B{{"Astra review"}}:::key
    A --> C{{"Claude review"}}:::key
    B --> D(["Review objections"]):::human
    C --> D
    D -->|Revise| A
    D -->|Both pass| E(["Public evidence"]):::out
```

Lean is a proof assistant. Its kernel checks a proof against a precise statement. We can ask it to justify the reduction from an infinite question to a finite calculation, prove the identities used by the checker, or check a specific value. Those are different amounts of work.

For base two Lean checks a numerical upper bound of **0.4925**. The sharper decimal in Tao’s table still relies on the numerical program. For bases 3, 5, 6, 7 and 10, the formal proofs cover finite identities used in the calculation. Both [[venue-palomar]] registrations are pending.

## Check other people’s work too

Our [six-replay note, v2](https://doi.org/10.5281/zenodo.25156945) covers Romanoff estimates, diagonal Ramsey numbers and Sidon subsets. We reproduced the arithmetic behind Tomar and Giraudin’s lower estimates of 0.110825 and 0.11096505 but missed a false input. L. Eriksson was the first to refute Pintz’s bound R₀ < 1.93656. He showed that 1.936677 < R₀ < 1.936833. We used his method with a larger cutoff to improve the upper endpoint. Our own calculation gives

**1.9366749103 < R₀ < 1.9367786262.**

Even the low end exceeds the assumed upper bound. The arithmetic check survives. The inference from it to those density bounds fails. Both numbers remain true as bounds, because 0.111362 [E2026] and our 0.11140885 exceed them; only their original derivations fail.

A separate replay followed the six. For Erdős problem 757, Pan Arabica Systems credits Codex (Ada Folio) with the proof and Lean formalization of 6/11* under Andre N.’s direction. We checked the definitions and replayed four Lean statements. Terence Tao merged [our contribution](https://github.com/teorth/optimizationproblems/pull/916) on 16 December 2026. [[work-six-replays]] also documents a parallel I11 argument and an earlier independent replay.

## Where we were second

The small cases of [[venue-erdosproblems]] taught me to look beyond papers when checking priority. I called f(25) = 15 new on 4 December and f(29) = 17 new on 5 December. H. Turcotte had computed both on 27 October. Tao merged [PR #557](https://github.com/teorth/optimizationproblems/pull/557) crediting us for both values. [PR #570](https://github.com/teorth/optimizationproblems/pull/570) corrected the credit. [[venue-open-problems-lab]] also reported the 25-point result in November. We independently verified the small cases through 27 points. At 29 our check remains partial because we lack part of the build history.

We also tried to prove a lower bound of 7/13 by bounding the number of points needed to meet every triple in a hypergraph. We called our proposed inequality J13. We published 18 tight examples (16 of them in class C) and a verifier. A. Ouahchi had already proved 8/15 on 1 December; R. Iqbal proved 7/13 on 11 December while our inequality remained a conjecture. We replayed both proofs. Iqbal’s argument establishes the J13 inequality only for graphs with no 3-regular subgraph, one in which every vertex belongs to exactly three edges. The distinction required a correction to our paper.

The [[work-f7-free-census]] makes a narrower question easy to investigate. It counts 2,602,464 connected triple systems through 13 vertices, including the single edge. The files record τ for the other 2,602,463. Six systems in the census attain equality in our proposed J13 inequality. A separate list includes those six and ten more on 17 vertices, for 16 in total. Anyone can inspect those examples without repeating the search.

## How to follow a result

Start with [[venue-tao-optimization-constants]] for the history of an inequality and the discussion of each change. Read the manuscript on [[venue-hexagon]]. Use [[venue-zenodo]] to cite a particular version of the paper, dataset or software. The [results repository](https://github.com/fortunto2/discovery-lab-results) puts the commands alongside the claims.

For the Romanoff lower bound, the shortest route is the [paper](https://doi.org/10.5281/zenodo.25206004), the [certificate](https://github.com/fortunto2/romanoff-c45) and [Eriksson’s report](https://github.com/teorth/optimizationproblems/pull/804). Together they show what we claimed, how we calculated it and what another mathematician obtained.
