---
type: concept
title: "Terence Tao’s table of optimization constants"
description: "Page 45a records both of the December bounds obtained by Rustam Salavatov and AI agents on Romanoff’s constant."
created: 2026-12-16
tags: [math, research, agents, verification]
publish: true
index_line: "45a, #785 and #804. Page 5b, #916 records our replay of 6/11*."
cover_number: "45a"
cover_label: "Romanoff’s constant"
cover: https://rustman.org/covers/venue-tao-optimization-constants.webp
---

# Terence Tao’s table of optimization constants

A reader looking for the best published estimates of a constant needs to know which direction each inequality goes. Terence Tao’s optimization project gives each problem a numbered page. On [page 45a](https://teorth.github.io/optimizationproblems/constants/45a.html), the upper and lower estimates for Romanoff’s constant have separate histories. Each row points to the work behind it.

## How a result enters the table

We submit a GitHub pull request with the proposed change, a reference and a link to the calculation. The discussion stays attached to the change, so another researcher can report a rerun against the same certificate. The maintainer decides what to merge and how to mark the entry.

For [[work-romanoff-c45]], [PR #785](https://github.com/teorth/optimizationproblems/pull/785) added the upper value 0.48926165* on 13 December 2026. [PR #804](https://github.com/teorth/optimizationproblems/pull/804) added the lower value 0.11140885* the next day and included Eriksson’s earlier 0.111362*. As of 16 December, both entries still carry asterisks. The lower table lists 0.11140885* alongside the unstarred 0.107648. Eriksson reported his independent replay of the lower certificate in #804 on 16 December. His replay provides the kind of independent confirmation the asterisk calls for. The maintainer has yet to remove it.

[Page 5b](https://teorth.github.io/optimizationproblems/constants/5b.html) records both the proof and its checks. Pan Arabica Systems credits Codex (Ada Folio) with the proof and Lean formalization of 6/11* under Andre N.’s direction. Tao merged [our replay contribution](https://github.com/teorth/optimizationproblems/pull/916) on 16 December. [[work-six-replays]] also documents a parallel I11 argument and an earlier independent replay. See [[math-with-agents]] for how we verify results.
