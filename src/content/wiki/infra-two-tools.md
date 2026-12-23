---
type: summary
description: "Where the things behind a dozen small products run: Cloudflare by default, a home server, one VPS and the Mac, plus how scheduled jobs are run and checked."
title: "Infrastructure: Cloudflare by default, exceptions by name"
created: 2026-04-07
updated: 2026-12-24
tags: [infra, cloudflare, wrangler, workers, d1, serverless, deployment]
course_module: 5
course_order: 6
publish: true
source_path: "1-methodology/infra-prd.md"
index_line: "THE map of where things run (2026-12-24). Cloudflare by default (wrangler config per repo, Worker+D1, Pages; Supabase where accounts are needed). Home server: SearXNG under runc since 2026-11-27 + watchers, see home-server-runbook. One VPS: Python video analysis + Temporal. Mac: launchd + Orca automations. Scheduled jobs: Worker cron, launchd, Orca; an agent job can exit 0 and still have failed. No SST/Pulumi"
cover: https://rustman.org/covers/infra-two-tools.webp
---

## What the plan said, and what happened

The raw doc `1-methodology/infra-prd.md` describes the earlier plan: SST for serverless and Pulumi for VPS, with Hetzner and Fly.io as further tiers. Practice went elsewhere. The active projects have no `sst.config.ts` and no `Pulumi.yaml`; on 2026-12-24 they held 38 wrangler config files in 18 project folders.

The first principle survived: one project, one deploy config, kept in the repo. The wrangler file became that config, and `wrangler deploy` applies it.

## Where things run

| Where | What | Why there |
|---|---|---|
| Cloudflare | sites (static assets on Workers, or Pages), APIs and crons (Worker + D1, R2, KV), a few Durable Objects and one Container | the default. Workers Paid, $5 a month |
| Supabase | Postgres and auth | products that need accounts |
| Home server | self-hosted search (SearXNG under runc, since 27 Nov 2026) and small watcher jobs | a residential IP: search engines captcha datacenter addresses. Runbook: [[home-server-runbook|a private page]] |
| One VPS, Docker Compose | a Python video-analysis service behind a Cloudflare Tunnel, and a Temporal server (as of 27 Oct 2026) | long-running processes a Worker cannot host |
| The Mac | agent loops, local jobs, a forward to the search box; Docker is the fallback for search | they need my files and tools |

Nothing runs on Hetzner. One project keeps a `fly.toml` as an escape hatch. Every custom domain left Vercel on 2026-12-22: one small Worker answers for 16 old hostnames (301 where a page moved, 410 where a product is retired), so a retired name keeps an owner instead of a DNS record pointing at a host nobody controls.

## Scheduled jobs

In February 2026 I drew a ladder: cron, Worker cron, Prefect, Temporal, Trigger.dev, moving up only when needed. What actually runs:

- **Worker cron triggers** for anything that fits in a Worker.
- **launchd** on the Mac for small local scripts: syncs, reminders, watchers.
- **Orca automations** for loops where an agent does the work on a schedule.
- Temporal stayed at one server with one daily job; Prefect and Trigger.dev were not adopted.

A job that stops running raises no error, and an agent job can exit 0 while its output says it failed. For Orca automations a daily check marks one red when its last run failed or is older than twice its period; launchd jobs and Worker cron triggers are not covered by it.

## Decision rule

1. Static site or landing: static assets on Workers, or Pages.
2. API, cron job, small database: a Worker with D1, plus R2 or KV.
3. State that has to live in one place (a room, a counter): a Durable Object.
4. A process the Worker runtime cannot host: Cloudflare Containers if it can sleep when idle, the VPS if it must run all the time.
5. Needs a residential IP: the home server, and the repo says so.

## What others found since (Oct 2026)

- **Spend caps that stop, not warn.** Simon Willison ([3 Oct 2026](https://simonwillison.net/2026/Oct/3/default-hard-budget-caps/)): agents make spinning up paid services frictionless, so caps should be hard and on by default. AWS shipped project spend limits in September 2026 (limited rollout) and Google Cloud shipped Spend Caps in July (reported). Know what each provider can cap before an agent gets deploy rights. The same lesson was paid for here in March 2026: several overnight Gemini CLI sessions in `--yolo` mode on Vertex AI looped through tool calls with no stop condition, and the guardrail written afterwards is a token budget per autonomous task, a warning at 2M input tokens and a hard stop at 5M. On Cloudflare, in September 2026 bots enumerated one site's filter URLs and the bill came to $198. Cloudflare has since added a Workers spend limit (beta) that blocks instead of only warning.

## Connections

- [[superduper-analytics]]: the counter every product reports to, a Worker with Analytics Engine and D1
- [[own-searxng-for-agents]]: the search that runs at home
- [[cloudflare-computer-agent-runtime]]: new agent primitives on the same platform
- [[privacy-as-architecture]]: on-device first, minimal cloud
