---
type: concept
description: "Many small bets instead of one big one: about 1 in 20 hits, so steer by dynamics and kill out loud."
title: "Portfolio approach — multiple small bets, not one big bet"
created: 2026-02-11
updated: 2026-12-11
tags: [patterns, portfolio, barbell, risk, indie-hacker]
course_module: 4
course_order: 2
publish: true
source_path: "2-inspiration/patterns.md"
index_line: "Multiple small bets, not one big bet. About 1 in 20 hits (Levels). Steer by dynamics, kill out loud"
cover: https://rustman.org/covers/portfolio-approach.webp
---

Build multiple small products instead of going all-in on one. Pieter Levels has launched 70+ projects; by his own count 4 of them made money and grew, a hit rate of about 5% ([trends.vc](https://trends.vc/micro-app-portfolios-report-5-hit-rate-vibe-coded-exits-portfolio-os/)). Fly Pieter hit $1M ARR in 17 days and later fell to zero: a hit can die fast too.

Why it works: diversified risk, cross-promotion, shared infrastructure; one hit funds the next experiments.

The barbell, applied to products:
- **90% safe** = consulting or day job (stable income)
- **10% experiments** = portfolio of small products (each a limited-downside bet)
- One winner can become the 90%

**Venture mindset:** most projects fail; at a 1-in-20 hit rate that is the expected outcome, not a verdict on you. One $50K MRR product pays for all the $0 experiments. Each "failed" project still leaves market research and reusable code.

**Steer by dynamics, kill out loud:** the portfolio only works if losers stop taking time. Instead of a fixed cap, watch each direction's trend: time in, releases out. Growing → put more in. Grinding (many commits, no release) → name what it ships and when. Stopped → park or kill it explicitly, so it does not rot half-alive.

**Code reuse multiplier:** shared stack templates, auth and analytics make each new product days of work, not months.

- [[antifragile-life-design]] — portfolio IS the barbell for products
- [[startup-validation|kill / iterate / scale]] — portfolio requires disciplined kill criteria
- [[solopreneur-patterns-summary]] — origin: patterns 1, 3, 4, 5 combined
- [[one-pain-one-feature-launch]] — each portfolio item = one pain, one feature, shipped fast
