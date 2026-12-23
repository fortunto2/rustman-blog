---
type: project
description: "SuperDuperAI is the umbrella: SuperDuper AI Teknoloji (Turkey, tech park with R&D tax benefits) + SuperDuperAI Corp (USA, Delaware). Not a single product — a portfolio vehicle for building privacy-first AI tools."
title: "SuperDuperAI — the company behind the products"
created: 2024-01-01
expires: 2027-01-31
updated: 2026-12-24
tags: [project, company, superduperai, turkey, usa, portfolio]
project_type: product
publish: true
index_line: "SuperDuperAI: the company, portfolio vehicle, Turkey + USA, consulting + products barbell; focus since 14 Nov 2026: Life2Film (iOS live, Studio for Mac, films cut with an agent); how products are made (harness, validation, promotion); table of which products are live, parked or rejected (Dec 2026); open-source portfolio incl. solograph (Rust) and swarm (Go)"
cover: https://rustman.org/covers/project-superduperai.webp
---

# SuperDuperAI

Portfolio vehicle for building privacy-first AI tools. Two legal entities: SuperDuper AI Teknoloji (Turkey, tech park with R&D tax benefits) + SuperDuperAI Corp (USA, Delaware).

**Web:** [superduperai.co](https://superduperai.co)

## Focus now: Life2Film

Since 14 November 2026 one product gets the work: [[project-life2film]], films from everyday
video. The iPhone app is live; Life2Film Studio for Mac is an agent-first editor where Claude
reads the film, looks at frames and proposes cuts you accept; the engine underneath is one Rust
core. How it is made, in posts:

- [[creative-video-with-claude]]: a day of footage to a film with an AI assistant
- [[creative-video-agent-cut]]: how the Chicago films were cut, an agent plus a Rust core and ffmpeg
- [[auto-montage-principles]]: how a machine cuts a film on the beat
- [[creative-video-shipping]]: one film, four doors (YouTube, Reels, Telegram, the archive)
- [[filmcraft-agent-built-editor]]: what a rival editor written by agents taught us

## How the products get made

Every product here goes through the same pipeline, described in the course and in
[[agent-stack]]: a harness around Claude Code ([[harness-engineering-summary]],
[[project-solo-factory]]), a niche scored before code ([[startup-validation|S.E.E.D. scoring]],
the launch playbook), then promotion and measurement ([[project-seo-cli]],
[[superduper-analytics]]). Case studies: [[project-visayes]] (data overruled opinion),
[[project-agent-board]] (an experiment that ended with zero deliveries).

## What is alive (2026-12-24)

Each product started from one real pain ([[one-pain-one-feature-launch]]).

| Product | Status | Link |
|---|---|---|
| Life2Film: films from everyday video | live | [[project-life2film]] |
| Starlapse: astrophotography camera | live | [[project-starlapse]] |
| VisaYes: visa photo check | live | [[project-visayes]] |
| Live2play: reel camera for musicians | live | [[project-live2play]] |
| Photo and Storage Sweep | live | [[project-photosweep]] |
| CurrencyPals | live | [[project-currencypal]] |
| FaceAlarm: face yoga tracker | live | [[project-facealarm]] |
| Caretta Friends: turtle nest monitoring | live | [[project-carettafriends]] |
| Jaw Harp Synth | live | [[project-kubizbeat]] |
| SuperDuper Terminal | live | [[project-swift-terminal]] |
| you2idea: idea search over YouTube | live | [[project-you2idea]] |
| Air Signal web, with Crew Air shift plans | live | [[project-airq]] |
| Air Signal and Crew Air iPhone apps | parked after App Store rejection | [[project-airq]] |
| Voxlog: on-device voice journal | rejected in App Review | |
| OpenWok: food delivery | parked | [[project-openwok]] |

The films about these products are made in [[project-superduperai-studio|SuperDuper Studio, a private tool of mine]]. The full list: [projects](/projects/).

The site's model guides: [Veo 3 Prompts: How to Use Veo 3 and 3.1 (2026 Guide)](https://superduperai.co/blog/veo3), [Kling 2.1 in 2026: Length, Audio, Price, and What Replaced It](https://superduperai.co/blog/kling-2-1), [Hailuo AI in 2026: MiniMax H3, Hailuo 02 and 2.3 Guide](https://superduperai.co/blog/hailuo-ai), [Midjourney Video Prompts (2026): V1 Guide, Length, Cost](https://superduperai.co/blog/midjourney-v1-video),
[GPT Image 1 Is Retired: GPT Image 2 and 2.5 Guide (2026)](https://superduperai.co/blog/gpt-image-1), [Google Imagen 4 vs Nano Banana: Specs and What Replaced It](https://superduperai.co/blog/google-imagen-4); research: [After the RSA panic: the 1024-bit keys that still sign your email](https://superduperai.co/blog/dkim-census-2026/).

## Open Source Portfolio

| Project | Description | Language | Links |
|---------|-------------|----------|-------|
| **solo-factory** | Claude Code plugin -- 76 skills, 2 agents for the startup pipeline | Markdown + Python | [GitHub](https://github.com/fortunto2/solo-factory) |
| **solograph** | Portfolio index and agent memory over MCP -- one binary, SQLite full-text search, 5 core search tools, plus brain_start, capture, mail, metrics and people search | Rust | [GitHub](https://github.com/fortunto2/solograph) |
| **swarm** | Coding agents in parallel, each task behind a test gate (early, Nov 2026) | Go | [GitHub](https://github.com/fortunto2/swarm) |
| **openai-oxide** | Idiomatic OpenAI client -- Rust/Node/Python, WebSocket, WASM | Rust | [GitHub](https://github.com/fortunto2/openai-oxide) |
| **rust-code** | AI terminal coding agent -- TUI, SGR loop, MCP; home of the sgr-agent crate | Rust | [GitHub](https://github.com/fortunto2/rust-code) |
| **supervox** | Voice pipeline TUI -- live call assistant, post-call analysis, agent chat | Rust | [GitHub](https://github.com/fortunto2/supervox) |
| **airq** | Air quality CLI and the shared Rust/WASM core behind Air Signal and Crew Air | Rust | [GitHub](https://github.com/fortunto2/airq) |
| **you2idea** | AI startup idea search from 700+ YouTube videos, 46 channels | Astro | [you2idea.com](https://you2idea.com) |

## Revenue Model

**Consulting:** video capture, streaming and computer vision work for a hardware company. Consulting funds product experiments.

**Barbell strategy:** 90% safe income (consulting) + 10% product bets. Each product is an experiment. Revenue is feedback, not the goal.

## Company Structure

**Turkey (SuperDuper AI Teknoloji):**
- Tech park residency (Antalya Teknokent)
- R&D tax benefits (0% KDV for software export)

**USA (SuperDuperAI Corp):**
- Delaware C-Corp
- For US market products and investor optionality

## Philosophy

- **Privacy-first:** on-device AI by default
- **One pain, one feature, launch:** each product starts from a single real problem
- **Portfolio approach:** diversify bets, not eggs in one basket
- **Offline-first:** works without internet, syncs when available
- **Open source as portfolio:** crates and tools build reputation, attract contributors

## Links

- [[antifragile-life-design]] -- company structure IS the barbell: consulting (safe) + products (upside)
- [[portfolio-approach]] -- SuperDuperAI = portfolio approach in practice
- [the manifesto](/wiki/manifest/) -- company embodies the manifesto principles
- [[origin-story]] -- SuperDuperAI is "the second chapter" of Life2Film's story
