---
type: concept
title: "Post-deploy watches: a prod change gets a watch the way a feature gets a test"
description: "Why every production change gets a few days of scheduled checks after it ships, what a watch is (http and command checks, 3-7 days, a final green check that closes it), and how it runs with and without a server."
created: 2026-12-18
tags: [harness, deploy, monitoring, production, checks, harness-core]
publish: true
course_module: 3
course_order: 10
learned_from: "harness-core watch tool (moved into the core 2026-12-18 from two profiles' versions), the personal profile's runner"
index_line: "Watch = 3-7 days of http/cmd checks after a prod change; a failure pages once a day, the last day runs a final check (green closes as verified, red stays open). Runner: the laptop every 30 min (inside an existing automation's precheck, 0.13 s) or a box. harness-core cli/watch, `<profile> watch add|run|list|done`"
cover: https://rustman.org/covers/post-deploy-watches.webp
---

# Post-deploy watches

**The rule:** every production change gets a watch, the way a feature gets a test. A test says the
code does what it should on my machine; a watch says the change still works out there a day and a week
later, when traffic, caches, cron jobs and other people's changes have had their turn.

## What a watch is

One file, `watches/<id>.json`, made by `watch add <id> --change "<what shipped, commit>"`:

- **checks**: `http` (a URL and the status code it must answer, redirects not followed) and `cmd`
  (a shell command; exit 0 is ok, its last line is the detail). A profile's own probes go in as `cmd`.
  `sql` checks are stored too, for a runner that has a database next to it.
- **days**: 3-7. Each run checks every open watch; a failing check pages the owner once a day, not
  every run.
- **the last day**: a final check. Green closes the watch as verified; red pages and keeps it open
  until the owner decides (fix, roll back, or close by hand).

## Where it runs

Without a server, the laptop is the runner. A separate schedule for it would be one more thing to
keep alive, so it rides on an automation that already runs every 30 minutes: `watch run` is one line in
its precheck and takes 0.13 s with nothing open. With a server, the profile's runner there owns the
state and `add / list / done` read it over ssh; the file format is the same.

A daily health check reads the result as a backstop: if the runner itself stopped, the check sees no
fresh verdicts.

## What it catches that tests do not

A redirect loop that only appears behind the CDN, an env var missing in production, a cron that
the deploy silently disabled, a page that answers 200 with an error body (that is what `cmd` checks
with `grep` are for). Each is a failure that no CI run can see, because CI never talks to production.

## Connections

- [[harness-registry]]: the harness the watch tool lives in
- [[every-task-is-a-loop]]: the same idea for work that takes more than one attempt
