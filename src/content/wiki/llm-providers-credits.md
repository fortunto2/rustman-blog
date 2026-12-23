---
type: catalog
title: "LLM providers & startup credits — where to get models, free tiers, and funding"
description: "Startup credit programs for AI companies re-checked in October 2026, and the free tiers you can use without applying, re-checked in December."
created: 2026-04-09
expires: 2027-01-29
updated: 2026-12-24
tags: [llm, providers, credits, startups, infrastructure, free-tier]
publish: true
index_line: "LLM credits catalog: startup programs re-checked 29.10.2026 (bootstrapped: Microsoft $150K, Alibaba $120K, Huawei, Backblaze $100K, Together $15K, Cloudflare $10K, ElevenLabs, Cartesia, Runway, fal.ai, Grok; closed: Anthropic, DeepInfra, Nebius, GitHub). Free tiers checked 24.12.2026: Gemini Flash (data used for training), Groq gpt-oss/qwen, OpenRouter :free 50/day (1000 after 10 credits), Cloudflare 10K neurons/day; Cerebras is now a $5 card-required trial. agy CLI limits and prices (6.12). No token price tables: read vendor pricing pages"
cover: https://rustman.org/covers/llm-providers-credits.webp
---

# LLM Providers & Startup Credits

Where to get model access without paying full price: startup credit programs first, then the
free tiers that need no application. Token prices are not kept here, they change too fast:
see the pricing pages linked at the end. What I actually use is on [[cloud-models-now]] and
[[local-models-now]].

---

## Startup Credit Programs

Re-checked on official pages on 29 Oct 2026. Most programs are one-time per company, so a second legal entity is a second chance.

### Open to bootstrapped companies (no VC, no referral)

| Provider | Credits | Requirements | What you get | Link |
|----------|---------|-------------|-------------|------|
| **Microsoft for Startups** | Up to $150K, unlocked over time by verified Azure usage | One entry point now ("Founders Hub" name retired); no investor needed; ~3-day review | Azure incl. Azure OpenAI | [startups.microsoft.com](https://startups.microsoft.com) |
| **Cloudflare for Startups** | $10K (Tier 3, was $5K) | Bootstrapped or <$1M raised, founded <10 years, first-time applicants only. Workers AI capped at $2.5K on this tier | Workers, R2, Pages, Workers AI | [cloudflare.com/forstartups](https://www.cloudflare.com/forstartups/) |
| **Together AI** | Up to $15K + 3h engineering (Build tier) | Raised under $5M, $0 counts | Open-model inference + fine-tuning | [together.ai/startup-accelerator](https://www.together.ai/startup-accelerator) |
| **xAI (Grok for Startups)** | 6–12 months of usage, sized by funding, revenue and AI spend | Live product, one grant per company. 20% on approval, 80% after onboarding; credits expire 6 months after they are applied | One balance for Grok, Grok Build, Grok Bot and the API (incl. Imagine image/video) | [x.ai/startups](https://x.ai/startups) |
| **ElevenLabs Startup Grants** | 33M characters (~$5.5K), 12 months | Under 25 staff, no funding test, any country; no agencies or kids' products; answer in ~1 week | TTS, dubbing, STT, SFX | [elevenlabs.io/startup-grants](https://elevenlabs.io/startup-grants) |
| **Runway Builders** | Up to 500K API credits (~$5K) + Tier 5 limits | Page says Seed to Series C, but the form offers "Bootstrapped" | Video-generation API | [runway.com/product/builders](https://runway.com/product/builders) |
| **fal.ai Startup Program** | $1K, then $2.5K / $5K as spend grows | Team in Europe or Asia only (US excluded); real users, revenue or an investor | Image/video-gen inference | [fal.ai/startups](https://fal.ai/startups) |
| **AWS Activate Founders** | $1K, up to $5K | Self-funded, pre-Series B, paid-tier AWS account, never had Activate credits | AWS incl. Bedrock | [aws.amazon.com/startups](https://aws.amazon.com/startups/credits) |
| **AssemblyAI** | Monthly credits for 12 months (size unpublished) | "Bootstrapped teams welcome"; speech must be central to the product | Speech-to-text | [assemblyai.com/startup-program](https://www.assemblyai.com/startup-program) |
| **Deepgram** | $1K, up to $100K via a partner | Case by case; no agencies; 12-month expiry | STT/TTS | [deepgram.com/startup-program](https://deepgram.com/startup-program) |
| **MongoDB for Startups (Inspire)** | Atlas credits + Voyage AI tokens (unpublished) | Bootstrapped tier, company under 7 years | Database, embeddings | [mongodb.com/solutions/startups](https://www.mongodb.com/solutions/startups) |
| **NVIDIA Inception** | Free membership; partner perks such as Lambda $1K | 1+ developer, website, incorporated, under 10 years | Perks, not credits of its own | [nvidia.com/startups](https://www.nvidia.com/en-us/startups/) |
| **Cartesia Startups Grant** | A year of the Scale tier: 96M Sonic/Ink credits + $299/mo agent credits | Startups at any stage; you agree to logo use and a social post. **Received 4 Nov 2026** (SuperDuperAi): 12 months of Scale, 8M credits a month, $300/mo agent credit, Scale concurrency, 2x rollover; condition: Cartesia Startups logo on our site. Details: [[cartesia]] | TTS/STT, voice cloning, 44 languages | [cartesia.ai/startups](https://cartesia.ai/startups) |
| **Backblaze Flamethrower** | Up to $100K B2 storage credits | Under 7 years, <100 staff, bootstrapped named as a fit; storage must be core (AI, video) | Object storage, no egress fees | [backblaze.com/flamethrower](https://www.backblaze.com/flamethrower) |
| **Alibaba Cloud AI Catalyst** | Up to $120K + 2B Model Studio tokens | No criteria published; AI video/image named as a priority; answer in 4–5 days | Qwen and Wan video models | [alibabacloud.com/en/startup/ai](https://www.alibabacloud.com/en/startup/ai) |
| **Huawei Cloud Startup** | $5K voucher minimum, up to $150K | Under 5 years (aggregators); company documents, ~10-day audit | Cloud, no investor needed | [startup.huaweicloud.com](https://startup.huaweicloud.com/intl/center) |
| **Akamai Rise** | Up to $120K in year 1, discounts in years 2–3 | Under 7 years; paid staff, real users, revenue or VC; Akamai must be a main provider; new account with a card | Cloud (ex-Linode), media prioritized | [akamai.com/cloud/start-ups/rise](https://www.akamai.com/cloud/start-ups/rise) |
| **Hume AI** | 40M credits, 12 months | "Qualifying startups and small businesses"; full terms did not render | Expressive voice | [hume.ai/startup-program](https://hume.ai/startup-program) |
| **Gcore for Startups** | CDN/WAAP/DNS bundle worth €18K+/yr, up to 30% off GPU | Up to Series A, tech product, 2-day review | Edge + GPU | [gcore.com](https://gcore.com/go/startups-apply-program) |
| **Sentry for Startups** | $5K, 12 months | Founded <2 years, <$5M VC, new to paying Sentry | Error tracking | [sentry.io/for/startups](https://sentry.io/for/startups/apply/) |
| **Vast.ai credit match** | Dollar-for-dollar match up to an agreed cap (~$2.5K) | Shipping workloads, no VC; you spend first | Cheap H100/H200 | [vast.ai/startup](https://vast.ai/startup) |
| **Mux** | $500, one year | New to Mux | Video infrastructure | [mux.com/startups](https://www.mux.com/startups) |
| **JetBrains Startup Program** | 50% off up to 10 IDE + 10 AI seats, 5 years | Founded <5 years, 48h review | Discount, not credit | [jetbrains.com/store/startups](https://www.jetbrains.com/store/startups/) |
| **Small SaaS tail** | Langfuse 50% off 12 mo; Intercom 93% off year 1; Framer Pro free year | Langfuse: bootstrapped or <$5M; Intercom: <$10M, <15 staff | Discounts | [langfuse.com/startups](https://langfuse.com/startups) |
| **xAI data sharing** | $25 signup + $150/mo | Opt-in data sharing (irreversible, team-wide). Amounts come from third-party guides; xAI's own pages did not show them in Oct 2026 | Grok API | [x.ai/api](https://x.ai/api) |

### VC-backed, referral-only, or closed (Oct 2026)

| Provider | Status |
|----------|--------|
| **Anthropic** | Bootstrapped cohort ($1K API + a free Claude Team year) opened 6 Oct 2026 and closed 9 Oct after "hundreds of thousands" applied. The page says the cohort is full |
| **OpenAI** | VC partner referral; small routes via Brex (~$1K) or Ramp perks |
| **Vercel for Startups** | Up to $30K, needs an approved accelerator or VC partner. The AI Accelerator ($6M pool, 40 teams) last ran Mar–Apr 2026 |
| **Modal** | $25K, seed–Series A, VC-backed or raised >$1M |
| **DeepInfra DeepStart** | Now needs $250K–$10M raised and a company under 2 years |
| **Nebius** | $150K needs $5M+ raised through a Nebius VC partner; Inception does not unlock it |
| **Google Cloud** | $2K pre-funded tier; higher tiers through partners |
| **DigitalOcean Hatch** | Applications paused until early 2027; credits exclude GPU and inference since May 2026 |
| **OVHcloud** | START is €10K (SCALE €100K is Series A+); Turkey not on the country list |
| **Scaleway** | EU-incorporated companies only |
| **Cerebras, Fireworks, Groq, Mistral** | Startup pages 404 or show no credits (Groq goes through a hand-picked partner program) |
| **Replicate** | Now part of Cloudflare, no standalone program |
| **GitHub for Startups** | $10K needs a partner and outside funding; GitHub Enterprise via Microsoft is Investor Network only |
| **Fly.io, Render, LangSmith, Auth0, Replit, Tencent, HubSpot** | VC-backed, seed minimums or partner codes ("bootstrapped not eligible" on Fly.io) |
| **Perplexity, Cohere, Oracle** | Perplexity $5K via referral (aggregators), Cohere a 25% discount, Oracle page blocked; unverified |
| **Apple, Google Play, RevenueCat, Adapty** | No money for small developers; free tiers only |
| **No program found** | Luma, Black Forest Labs, Kling, Hedra, HeyGen, Pika, Twelve Labs, Hugging Face, Stability, Ideogram, Recraft, Krea, D-ID, Synthesia, Higgsfield, LTX, Moonvalley, Hetzner, IBM, Crusoe, Lightning AI |

### Turkey

- **KOSGEB AI Credit** is a loan, not free credit: 0% interest, 500K–5M TL over 24 months (12 grace), spent on AWS, Google or Azure AI services through the GO Dijital Cüzdan. Needs a Teknogirişim badge (free, e-Devlet) and a bank guarantee letter ([kosgeb.gov.tr](https://www.kosgeb.gov.tr/site/tr/genel/destekdetay/9414))
- **Herkes İçin GPU** (Ministry of Industry): first call expected around spring 2027; watch sanayi.gov.tr
- A Turkish legal entity opens programs a Delaware corp cannot: fal.ai (Europe/Asia teams), and it is a fresh applicant at Microsoft, Google Cloud, Huawei and Alibaba

### Community Signal (Reddit)

- **Together AI**: wide model selection, good price/quality. Few post-mortem reviews of the accelerator, but tiers are clear (Apr 2026)
- **xAI / Grok** (Oct 2026): Grok 4.7 is tuned for coding agents, chat got weaker; Grok Build is liked as a harness but weekly limits were cut in August; the Imagine video API is praised for native audio and lip sync, but moderation tightened in April 2026 and failed generations are still billed. YC Startup School xAI credits ($2.5k) were offered for $100–1,000 on Reddit, so price them low

### Credit Stacking Strategy (bootstrapped, Oct 2026)

Apply in this order:
1. **Microsoft for Startups**: the largest ceiling without an investor, earned through usage
2. **Voice and video APIs** (minutes per form, answer within a week): ElevenLabs, Cartesia, Runway, fal.ai (needs a European or Asian entity), Grok for Startups, Hume
3. **Clouds with big "up to" ceilings**: Alibaba AI Catalyst, Huawei, Backblaze (if you store video), Akamai (only if it will host something)
4. **Mid-size**: Cloudflare Tier 3 ($10K), Together Build ($15K)
5. **Small tail**: AWS Founders, AssemblyAI, Deepgram, MongoDB, Sentry, Mux, NVIDIA Inception → Lambda $1K

**On paper about $700K, in practice far less.** Most of the total is "up to" ceilings from clouds (Huawei, Alibaba, Akamai, Microsoft, Backblaze) that pay the minimum unless you become a real customer. The fixed grants that pay out on approval are the voice and video ones, each $1–6K. The "$500K+ without VC" of April 2026 came from a different list: DeepInfra, Nebius and DigitalOcean have since closed to bootstrapped companies, and Anthropic's open cohort filled in three days. An incubator or accelerator partner code (Microsoft, AWS Portfolio up to $200K, Cloudflare Tier 1–2) is still the main lever.

*Credits and requirements change; check provider pages for current terms.*

---

## Free Tiers (no application needed)

Each row read on the vendor's page on the date shown.

| Provider | What is free | Watch out | Checked |
|---|---|---|---|
| **Google AI Studio** | Gemini Flash and Flash-Lite models, among them 3.8 Flash, 3.6 Flash and 3.5 Flash-Lite ([pricing](https://aistudio.google.com/docs/pricing)) | Free-tier content is used to improve Google's products. 2.5 Pro and 2.5 Flash are deprecated ([list](https://aistudio.google.com/docs/deprecations)) | 24 Dec 2026 |
| **Groq** | Free plan; text models in the limits table are gpt-oss-120b, gpt-oss-20b and qwen3.8-27b, plus Whisper for speech ([limits](https://console.groq.com/docs/rate-limits)) | The published numbers are Developer-plan base limits; read your own on the account page. No Llama text models in the table | 24 Dec 2026 |
| **OpenRouter** | `:free` models, 20 requests a minute ([limits](https://openrouter.ai/docs/api-reference/limits)) | 50 requests a day, 1,000 once you have bought 10 credits | 24 Dec 2026 |
| **Cloudflare Workers AI** | 10,000 neurons a day ([pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)) | Beyond that needs Workers Paid. Kimi K2.6/2.7, GLM 5.2/5.3, DeepSeek V4/V4.1 and inkling-2-small need Workers Paid or AI Gateway credits even within the free allocation (pricing page, 24 Dec 2026) | 24 Dec 2026 |
| **Cerebras** | Not free any more: a $5 trial that expires in 30 days ([limits](https://inference-docs.cerebras.ai/support/rate-limits)) | Needs a verified payment card | 24 Dec 2026 |

Not re-checked on 24 Dec 2026: NVIDIA NIM (build.nvidia.com), Hugging Face inference,
SambaNova trial.

> Measured 6 Dec 2026: no separate API token needed. A `wrangler login` OAuth token already carries `ai:write`, and `https://api.cloudflare.com/client/v4/accounts/<id>/ai/v1/chat/completions` is OpenAI-compatible. The token lives ~1 h; `wrangler whoami` refreshes it. Tools that split model ids on "@" (Shinka) need a proxy mapping `cf/...` to `@cf/...` (discovery-lab `scripts/cf_ai_proxy.py`). Catalog: `wrangler ai models list --json` (25 text models on that date, incl. deepseek-v4.1-flash, glm-5.3, qwen3.8-27b, inkling-2-small).

### Google Antigravity CLI (`agy`), measured 6 Dec 2026

Gemini CLI stopped serving personal accounts and Google AI Pro/Ultra on 18 June 2026; it takes API keys only now. Its successor is `agy` (`brew install --cask antigravity-cli`, 1.5.25), login = browser OAuth + paste code, then a consent screen whose data-collection box comes pre-ticked (untick it). Headless: `agy --model gemini-4-hydrogen-high --output-format json -p "..." < /dev/null` (`-p` must be last before the prompt). `agy usage` prints the weekly meter.

- **Free tier, Workspace account:** models `gemini-4-hydrogen-{low,medium,high,xhigh}`; one 26k-token agent call (21k in, 4k out) took **3% of the weekly limit**, so ~30 such calls a week. Useful for a second opinion, not for an evolution loop.
- **Prices in Turkey (one.google.com, 6 Dec 2026):** AI Plus 199,99 TL, **AI Pro 869,99 TL** (Gemini 4 Neon in Antigravity, 5 h + weekly caps), Ultra from 4.749,99 TL. Only discount shown: students (Plus free for a year). Google One plans need a personal Gmail account: a Workspace account gets "sign in with a personal account".

---

## See Also

- [[token-efficient-web-requests]]: ask for markdown (many doc sites answer), convert the rest, truncate to a budget
- [[infra-two-tools]]: where things run: Cloudflare by default, exceptions by name
- [[cheap-compute-cpu-gpu]] — renting raw CPU cores and GPUs by the hour (Vast, Oracle A1, spot, Thunder, Kaggle free)
- [[privacy-as-architecture]] — when to self-host vs use API
- [[apple-on-device-ai]] — zero-cost on-device inference for iOS

---

## Pricing Comparison Sites

| Site | What | Link |
|------|------|------|
| **Artificial Analysis** | Quality + speed + price benchmarks, industry standard | [artificialanalysis.ai](https://artificialanalysis.ai) |
| **Price Per Token** | 300+ models, cheapest finder, coding/RAG leaderboards | [pricepertoken.com](https://pricepertoken.com) |
| **CostGoat** | 309 APIs, quality/price/value scoring | [costgoat.com](https://costgoat.com/compare/llm-api) |
| **Infrabase** | 53 providers, EU flagged, hosting type filters | [infrabase.ai](https://infrabase.ai/compare/inference-apis) |
| **Epoch AI** | Historical price trend analysis (academic-grade) | [epoch.ai](https://epoch.ai/data-insights/llm-inference-price-trends/) |

Vendor price lists: [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing), [Google](https://aistudio.google.com/docs/pricing), [Groq](https://console.groq.com/docs/models).

---

*Credit programs re-checked 29 Oct 2026, free tiers 24 Dec 2026. Add providers as you discover them.*
