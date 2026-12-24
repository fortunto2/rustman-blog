---
type: hub
title: "Doing mathematics with AI agents"
description: "Rustam Salavatov describes how agents helped bound Romanoff’s constant, verify small Sidon sets and replay other researchers’ proofs."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
feed: true
github: fortunto2/discovery-lab-results
index_line: "Status table of our math results, checked 24 Dec 2026 (the one place for current values): 45a ours 0.4892527* / 0.11140885*, rivals 0.4892384* / 0.111491321*, 5b 29/53*, two Palomar entries, census, replays v3, S(6)>=545. Method: certificates, two critics, Lean."
cover_number: "32,768"
cover_label: "Cells in the lower certificate"
cover: https://rustman.org/covers/math-with-agents.webp
updated: 2026-12-24
expires: 2027-01-07
---

# Doing mathematics with AI agents

On 16 December 2026, L. Eriksson reported a number in a [GitHub discussion](https://github.com/teorth/optimizationproblems/pull/804). He had run our certificate for the lower density of integers that are a prime plus a power of two. His result was **0.11140885461906357**. We had claimed 0.11140885. The method was Eriksson’s own. We had used it, with his 71-prime modulus, to improve his earlier estimate of 0.111362.

I’m Rustam Salavatov. Under my direction, AI agents designed searches, wrote code and proofs, ran computations and drafted the texts. Separate agents reviewed the work. Each Hexagon deposit declares that AI generated most of the text and that I checked it only in part. I take responsibility for the published results. My confidence rests on the certificates and independent replays.

## Where the results stand

Checked on **24 December 2026** against Tao’s pages [45a](https://teorth.github.io/optimizationproblems/constants/45a.html) and [5b](https://teorth.github.io/optimizationproblems/constants/5b.html) and the archive records. Other pages here link to this table for the state of a result. An asterisk on Tao’s table means the maintainer has not marked the row as confirmed.

| Question | Our result | Outside replay of ours | Best listed by others |
|---|---|---|---|
| [[work-romanoff-c45]], upper | 0.4892527* (17 Dec), [code v1.6.0](https://doi.org/10.5281/zenodo.25341235) | none posted for this row | 0.4892384* (N. Tiruviluamala, 22 Dec), after 0.489241* (18 Dec); both start from our 0.48926165 certificate |
| Same, lower | 0.11140885*, [paper](https://doi.org/10.5281/zenodo.25206004) | L. Eriksson, author of the method, 16 Dec | 0.111491321* (N. Tiruviluamala, 19 Dec), awaiting replay |
| Erdős #757, general bound | no bound of ours; we replayed 7/13 and 6/11* | not applicable | 29/53* (N. Tiruviluamala, 18 Dec), awaiting replay |
| [[erdos-757-independent-verification]] | checked through 27 points, partial at 29, [v6](https://doi.org/10.5281/zenodo.25139833); H. Turcotte computed these first | none that I can cite | |
| [[work-pbk-density]] | ten inequalities for five bases, [v2](https://doi.org/10.5281/zenodo.25206022) | none that I can cite | |
| [[work-lean-formalizations]] | registered on Palomar 18 Dec | registry checks, trust “high” | |
| [[work-f7-free-census]] | [dataset](https://doi.org/10.5281/zenodo.25184124), [note](https://hexagonmath.org/2612.04017) | none that I know of | |
| [[work-six-replays]] | [note, v3](https://doi.org/10.5281/zenodo.25395985), with one known error | checks of others’ work | |
| [[work-romanoff-survey]] | 13 matches in 16 finite checks | none that I can cite | |
| [[schur-number-6-search]] | no result; paused | | S(6) ≥ 545 (Onur Eser, 12 Dec) |

The upper row uses conditioning events published by Tiruviluamala and Devin Wright. What is ours in it is a tighter enclosure on each logarithmic bin. Rivals refined our pinned certificate within days of its release.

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

For the paper we extended A. LaVerdi’s construction using a 51-prime base and 17,792 units. The certificate retains the base profile modulo four for the 400 units with the largest contrast. It gave **upper density below 0.48926165**. The lower calculation, using Eriksson’s method, gave **lower density at least 0.11140885**. The two statements leave room between them. We have neither determined a common limit nor assumed one exists.

A quick check from [discovery-lab-results](https://github.com/fortunto2/discovery-lab-results) takes about 30 seconds.

```sh
results/45a-romanoff-upper/verify.sh
```

It reads stored certificates, tries a case with a known answer, checks a lemma by brute force and adds the parts exactly. With `--full` it re-evaluates the bound in about an hour. A reader who doubts the stored intermediate values has a reason to spend the extra time.

## Where the computation ran

We used a pool of ordinary computers the family already owns (macOS, Linux, Windows) plus rented cloud CPU boxes when needed. [[work-superdupercomputer]] describes the queue. Before a worker gets a job, its program has to return the expected answer on a control problem. If it loses contact, another worker can take the unfinished job.

For the lower bound the pool handled the tail of a quantity called R₀, the weights, the final 32,768 cells and their evaluation. The certificate lets someone check the result without recreating that arrangement of computers. Eriksson’s rerun is a concrete example.

## Two critics and a formal proof

For release reviews we give the proposed result to two critics from different model families. We used OpenAI’s GPT-6.3 Astra alongside Claude Sonnet or Opus. If either finds a blocking issue, we revise the work and put it through another round. Both critics passed the lower certificate in round four. The first set of five general-base certificates took six rounds. We wrote up the method in [a paper on checkers and paired critics](https://doi.org/10.5281/zenodo.25395773).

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

For base two Lean checks a numerical upper bound of **0.4925**. The sharper decimal in Tao’s table still relies on the numerical program. For bases 3, 5, 6, 7 and 10, the formal proofs cover finite identities used in the calculation. Both projects are [[work-lean-formalizations|registered on Palomar]].

## Check other people’s work too

[[work-six-replays]] covers Romanoff estimates, diagonal Ramsey numbers and Sidon subsets. We reproduced the arithmetic behind Tomar and Giraudin’s lower estimates of 0.110825 and 0.11096505 but missed a false input, Pintz’s bound R₀ < 1.93656. L. Eriksson was the first to refute it. We used his method with a larger cutoff and obtained **1.9366749103 < R₀ < 1.9367786262**. The arithmetic check survives. The inference from it to those density bounds fails. Both numbers remain true as bounds, because larger lower bounds (0.111362 [E2026] and our 0.11140885) exceed them; only the original derivations fail.

## Where we were second

The small cases of [[venue-erdosproblems]] taught me to look beyond papers when checking priority. I called f(25) = 15 new on 4 December and f(29) = 17 new on 5 December. H. Turcotte had computed both on 27 October, and [PR #570](https://github.com/teorth/optimizationproblems/pull/570) corrected the credit. [[venue-open-problems-lab]] had also reported the 25-point result in November.

We also proposed an inequality, J13, as a route to 7/13. A. Ouahchi proved 8/15 on 1 December, and R. Iqbal proved 7/13 on 11 December while J13 remained a conjecture. Iqbal’s argument establishes it only for graphs with no 3-regular subgraph, a distinction that required a correction to our paper.

## How to follow a result

Start with the table above. [[venue-tao-optimization-constants]] has the history of each inequality, [[venue-hexagon]] the manuscripts and [[venue-zenodo]] the citable versions. The [results repository](https://github.com/fortunto2/discovery-lab-results) puts the commands alongside the claims.
