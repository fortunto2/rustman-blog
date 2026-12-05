---
type: concept
title: "What an AI film costs: 158 Higgsfield community films, measured"
description: "Credits, takes and model mix of 158 public AI films on Higgsfield (Sep-Dec 2026): a 5-minute film takes a median 6,200 credits and about one generation per finished second; Seedance carries 42% of the spend."
created: 2026-12-05
tags: [ai-film, video, seedance, higgsfield, pricing, research, life2film]
publish: true
feed: true
learned_from: "Public Higgsfield community data pulled 05.12.2026 (project list API + project pages, no login): _work/higgsfield-films/ (projects.csv, report.md, scrape.py, analyze.py); prices from higgsfield.ai/pricing.md 05.12.2026; API prices from 3-inbox/2026-11-24-seedance-2-5-api-price-comparison note"
index_line: "Note: cost of AI films on Higgsfield, 158 public community films >60 s made 06.09-05.12.2026 (130 most viewed + 28 others). p25/median/p75: length 229/322/411 s; credits per film 1,857/6,171/14,953; per finished minute 494/1,239/2,453; generations per minute 24/56/105 (~1 take per final second). 5-min film ~6,200 credits median, p75 ~12,300; 65% of films cost ≤10,000 credits. Popular half spends 8,880 vs 4,139 median (longer, pricier takes, same take count). Credit share: Seedance 42%, Soul/Cinema Studio 12%, GPT Image 9%, Nano Banana 8%, Kling 0.2%. Leader pipeline: Nano Banana Pro or Soul stills → Seedance 2.5 motion → Topaz upscale. $: monthly plans $0.042-0.049/credit → 10k credits $420-490; same Seedance work via cheapest API ~$230 (Soul/Cinema Studio not on API)"
cover: https://rustman.org/covers/ai-film-cost-higgsfield-2026.webp
---

# What an AI film costs: 158 Higgsfield community films, measured

## Short version

Higgsfield shows, under every public community project, how many generations and credits it took
and which models did the work. I pulled 158 films longer than a minute, made between 6 September
and 5 December 2026, and counted.

| Per film (p25 / median / p75) | |
|---|---|
| Length | 3:49 / 5:22 / 6:51 |
| Credits per film | 1,857 / 6,171 / 14,953 |
| Credits per finished minute | 494 / 1,239 / 2,453 |
| Generations per finished minute | 24 / 56 / 105 |

- **About one generation per second of the final cut.** A 5-minute film is ~280 takes.
- **A 5-minute film: ~6,200 credits at the median, ~12,300 at p75.** 65% of the films cost 10,000
  credits or less.
- **Seedance does the moving.** It is at least 5% of the stack in 144 of 158 films and 42% of all
  credits spent. Kling is down to two films.

## Who spends what

```mermaid
flowchart LR
  A[Stills<br/>Nano Banana Pro or Soul] --> B[Motion<br/>Seedance 2.5]
  B --> C[Upscale<br/>Topaz]
  C --> D[Edit]
```

| Model family | Share of all credits |
|---|---|
| Seedance (2.0, 2.5) | 42% |
| Soul / Cinema Studio (Higgsfield's own) | 12% |
| GPT Image | 9% |
| Nano Banana | 8% |
| Kling | 0.2% |
| Other (mostly Seedream, skewed by two huge projects) | 29% |

The more-viewed half spends about twice as much: median 8,880 credits against 4,139, and 1,574
per minute against 942. Those films are longer (6:24 vs 4:40), but they do not take more takes
per minute (58 vs 52). They pay more per take. That is a correlation, not proof that spending
buys views: the most-viewed film, *Snap* (232k views, 17:47), sits at the median cost per minute,
and *The Last Dance* reached 93k views on 3,125 credits.

## What that is in money

Higgsfield's monthly plans work out to **$0.042-0.049 per credit** (Plus $59 for 1,200; Ultra
$129 for 3,000, $250 for 6,000; 05.12.2026). Annual billing is about a third of that.

| Film | Credits (median) | Monthly plans |
|---|---|---|
| 3 minutes | ~3,700 | $155-180 |
| 5 minutes | ~6,200 | $260-300 |
| 5 minutes, p75 | ~12,300 | $515-600 |

The Seedance part can be bought by API instead. At the cheapest Seedance 2.5 route I know
($0.162/s at 720p, $0.398/s at 1080p), the work 10,000 credits buy on Higgsfield costs about
**$230**, roughly half the monthly-plan price. What you cannot buy by API is Higgsfield's own
Soul and Cinema Studio models, which carry the look of a good share of these films.

## Caveats

- The sample leans popular: 130 of the 158 are the most viewed.
- Views accumulate, so older films have more.
- "Credits" is everything the project spent, discarded takes included; work done outside
  Higgsfield is invisible.
- Dollar figures assume every credit is used; plan credits expire monthly.

## Films worth studying

- [Snap](https://higgsfield.ai/@cineura/projects/snap): the most viewed, average cost per minute.
- [The Last Dance](https://higgsfield.ai/@diab_naouri/projects/the-last-dance-still-wating): 3:49
  on 3,125 credits, Nano Banana Pro plus Seedance 2.5.
- [Life Meter](https://higgsfield.ai/@muzart/projects/life-meter): a typical budget, 6:41 on 8,565.

Related: [[seedance-2-5-prompting]] for how to prompt the model that takes 42% of the spend; [[neu-wave-ai-film-festival-2026]], where the room said generation got cheap and
directing did not. A fuller write-up with charts and an explainer video comes later.

The prompts behind these films, read: [How the top AI films prompt Seedance: 4,446 open prompts, read](https://superduperai.co/blog/higgsfield-seedance-prompts-2026).
