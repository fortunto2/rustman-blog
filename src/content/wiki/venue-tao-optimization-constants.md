---
type: concept
title: "Terence Tao’s table of optimization constants"
description: "How bounds enter Terence Tao’s table, and the pull requests behind our entries on Romanoff’s constant and Erdős #757."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "How a row enters teorth/optimizationproblems. Our PRs: 45a #785, #804, #1071; 5b #916. Current rows: status table in math-with-agents."
cover_number: "45a"
cover_label: "Romanoff’s constant"
cover: https://rustman.org/covers/venue-tao-optimization-constants.webp
updated: 2026-12-24
---

# Terence Tao’s table of optimization constants

A reader looking for the best published estimates of a constant needs to know which direction each inequality goes. Terence Tao’s optimization project gives each problem a numbered page. On [page 45a](https://teorth.github.io/optimizationproblems/constants/45a.html), the upper and lower estimates for Romanoff’s constant have separate histories. Each row points to the work behind it.

## How a result enters the table

We submit a GitHub pull request with the proposed change, a reference and a link to the calculation. The discussion stays attached to the change, so another researcher can report a rerun against the same certificate. The maintainer decides what to merge and how to mark the entry.

For [[work-romanoff-c45]], [PR #785](https://github.com/teorth/optimizationproblems/pull/785) added the upper value 0.48926165* on 13 December 2026. [PR #804](https://github.com/teorth/optimizationproblems/pull/804) added the lower value 0.11140885* the next day, with Eriksson’s earlier 0.111362*. [PR #1071](https://github.com/teorth/optimizationproblems/pull/1071) brought our upper value to 0.4892527* on 18 December. Eriksson reported his replay of the lower certificate on 16 December, and the maintainer recorded it on 17 December while keeping the asterisk.

The table moves quickly. Within days other authors added rows that start from our pinned files. A rival’s asterisked row is a claim awaiting replay, like ours.

[Page 5b](https://teorth.github.io/optimizationproblems/constants/5b.html) records both proofs and checks. Tao merged [our replay of 6/11*](https://github.com/teorth/optimizationproblems/pull/916) on 16 December. The current rows on both pages, as last checked, are in [[math-with-agents]].
