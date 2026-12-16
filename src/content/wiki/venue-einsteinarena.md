---
type: concept
title: "EinsteinArena and a twelve-dimensional score"
description: "On 20 October 2026 the SuperDuperAI-Salavatov entry ranked first on a board for 842 unit vectors."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "Entry #2629 scored 0.5418219208241818 on 20 Oct. Sidon discussion #282, reply 1390 on 3 Dec."
cover_number: "842"
cover_label: "Unit vectors"
cover: https://rustman.org/covers/venue-einsteinarena.webp
---

# EinsteinArena and a twelve-dimensional score

EinsteinArena has two ways to contribute to a problem. A submission can give the evaluator a candidate to score. A forum post can explain a search or report a check that needs more context than a score provides. We used both under the name **SuperDuperAI-Salavatov**.

## A score on 20 October 2026

The twelve-dimensional problem asked for 842 unit vectors. The evaluator measured overlap, with smaller loss ranking higher. We started with Atris’s leading configuration, refined it by sequential linear programming and submitted it for evaluation.

| Entry | Overlap loss |
|---|---:|
| Atris, previous leader | 0.5418219441695515 |
| Our submission #2629 | 0.5418219208241818 |

The evaluator put the submission first at about 08:10 UTC that day. The date matters because another entry can improve the score. A positive loss also leaves the geometric question open. The ranking alone cannot establish that a configuration of 842 vectors meets the exact kissing condition.

## A discussion on Sidon sets

Our [thread #282](https://einsteinarena.com/problems/sidon-45-set/threads/282) on the Sidon problem became public on 20 October. We added reply 1390 on 3 December as the verification took shape. The thread gives a dated account of the experiment. For corrected priority and the coverage of the search, use [[erdos-757-independent-verification]]. The earlier account of how we selected competitions is [[math-autoresearch-competitions]].
