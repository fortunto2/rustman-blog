---
type: project
description: "AI platform that turns everyday moments into meaningful montages. Rust core (video-analyzer, 18 crates), an iPhone app live since August 2026 and Life2Film Studio, an agent-first video editor for Mac. The original dream since 2014; the first, web version had 1M+ registrations by 2021."
title: "Life2Film — turn everyday moments into meaningful montages"
created: 2014-01-01
tags: [creative, project, ios, life2film, video, ai, montage, flagship, rust, wasm]
project_type: app
publish: true
source_url: "https://life2film.com"
index_line: "Life2Film: the original dream (2014), video montage with on-device AI; iOS live since 13 Aug 2026, Studio for Mac 0.4 (agent-first editor), the one product I work on since 14 Nov 2026; Rust core 18 crates"
cover: https://rustman.org/covers/project-life2film.webp
---

# Life2Film

AI platform that automatically creates beautiful films from your everyday videos — selecting worthy moments, matching music, preserving memories and emotions.

**Status, November 2026:** Life2Film is the one product I work on (since 14 November). The iPhone app is live, Life2Film Studio for Mac is the agent-first editor where Claude reads the film and proposes cuts, and my own travel films are cut with it: [[creative-video-with-claude]], [[creative-video-agent-cut]].

> "Start collecting experiences, not money. You are the sum of your experiences... Only your memories and impressions don't lose their value"

<iframe width="100%" height="400" src="https://www.youtube.com/embed/HpqiNjCTVIU" title="LIFE.FILM — Turn Your Life to Film" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px; margin-bottom: 1.5rem;"></iframe>

## The Problem

- Only 1% of people upload to YouTube. Most recorded videos sit unwatched
- Storage fills up, memories fade. Children grow up as if they were never small
- Creating a nice montage takes hours of editing skill most people don't have

## The Solution

AI watches your videos, finds the best moments, adds music, and creates a film. No editing skills, no equipment, no budget. Minutes, not hours.

**Fractal Hypervideo** — combine multiple videos into one. Daily films → monthly → yearly. Dive into any moment infinitely deep, like a time machine for your life.

## Architecture

**Core: video-analyzer** — Rust workspace with 18 crates. Frame-level video analysis engine; the main ones:

| Crate | What it does |
|-------|-------------|
| `va-domain` | Core types, timeline, segments |
| `va-scene` | Scene detection, shot boundaries |
| `va-audio` | Audio analysis, beat detection |
| `va-features` | Visual features, quality scoring |
| `va-director` | AI montage decisions, story structure |
| `va-project` | Project management, export |
| `va-studio-ffi` | What the native Studio window reads from the core: a timeline in film time |
| `va-clap-host` | Runs a CLAP audio plugin offline: a WAV in, a WAV out |
| `va-afm` | Apple's on-device foundation model as an LLM client |
| `va-stt` | Speech-to-text |
| `va-otio` | OpenTimelineIO integration |
| `va-wasm` | WebAssembly build for browser |
| `va-gui-dioxus` | Desktop GUI (Dioxus/Rust) |

**Platforms** (as of Oct 2026):
1. **iOS** — live in the [App Store](https://apps.apple.com/app/id6761656888) since 13 Aug 2026 (1.15 on sale since 28 Oct); Android later
2. **Mac** — [Life2Film Studio](https://life2film.com/studio/), the agent-first video editor (0.4, Nov 2026): a native timeline editor that plays a film from the original files, where Claude or another agent reads the film, looks at frames and proposes cuts you accept. Sound runs through live CLAP plugins ([[project-superduper-dsp]]). The earlier Studio (0.3, Dioxus) did the analysis and the montage on the Mac
3. **Web** — an earlier WASM/web version existed and is retired; the `va-wasm` crate remains in the engine

## Vision

From [life2film.com/about](https://life2film.com/about):

- **Life Calendar** — 90 years × 52 weeks = 4,680 cells. Each recorded week fills a cell. How many of your weeks have you preserved?
- **Collaborative editing** — group vacation? Everyone uploads, AI creates one combined film
- **LifeGO** — geotag gamification: filming in rare locations yields higher rewards
- **Creator ecosystem** — Creator, Director, Editor, Musician, Sponsor, Moderator roles

## Why Rust

The original Life2Film (2014) was Python + Yahoo's [hecate](https://github.com/yahoo/hecate) for video analysis. Rewrote it in Rust and got:

- **100x more convenient** — direct FFmpeg API access, frame processing in memory, entire pipeline in one binary
- **One binary, every platform** — compile to iOS, Android, desktop, or WASM for browser. Same core algorithm everywhere
- **Rust + Swift = Apple must-have** — Rust core for performance, Swift for native UI and Apple APIs
- **DDD finally works** — strict types, ownership, algebraic data types. What I was forcing with Pydantic in Python is native in Rust

Cross-platform bridges: WASM for web, [PyO3](https://pyo3.rs/) for Python, [UniFFI](https://mozilla.github.io/uniffi-rs/) for Swift/Kotlin/C#.

> "Rust — the programming language and my short name (Rust'am). With agents, the more typed and strict the language, the better. Python is for humans — but IDEs aren't needed anymore."

## The Story

Started in 2014 as a website. The first version, a website, passed 1M registrations by 2021, nearly all from search, but the technology wasn't ready, and that version closed in 2021; in that form it no longer works. The dream never left: Life2Film is rewritten from scratch around the same idea, as a mobile-first app. SuperDuperAI is the second chapter. Now AI can do what was impossible then: understand video content, detect emotions, match music, create meaningful edits automatically.

## Stack

- **Core:** Rust (video-analyzer workspace, 18 crates)
- **Mobile:** Swift (iOS), Kotlin (Android planned)
- **Mac:** Life2Film Studio, a native app over the Rust core (`va-studio-ffi`)
- **Web:** the earlier WASM version is retired; `va-wasm` stays in the engine
- **AI:** on-device where possible ([[apple-on-device-ai]])

## Links

- **[Life2Film Studio](https://life2film.com/studio/)** — the free agent-first editor for Apple Silicon: `brew install --cask fortunto2/tap/life2film-studio`. How to connect Claude or any MCP host: [life2film.com/studio/agent](https://life2film.com/studio/agent/)
- [[creative-video-with-claude]] — how I cut nine days in Chicago with it and Claude, step by step
- [life2film-engine on npm](https://www.npmjs.com/package/life2film-engine) — the analysis core (beats, shots, frame quality) as WebAssembly, to build into your own code
- [life2film.com](https://life2film.com)
- [About — full vision](https://life2film.com/about) — Life Calendar, ecosystem, Fractal Hypervideo
- [[origin-story]] — the personal story behind Life2Film
- Guides from the site: [The automatic montage tools that came and went](https://life2film.com/blog/automatic-montage-tools/), [Auto beat sync: how CapCut, Filmora and the automatic apps place cuts on the music](https://life2film.com/blog/auto-beat-sync-apps/), [Cut video to the beat automatically, free in the browser (or by hand)](https://life2film.com/blog/cut-video-to-the-beat/), [What each Life2Film preset does: Just a film, Summary, Reels, Travel, Chronicle, Birthday, New Year, Vlog](https://life2film.com/blog/life2film-presets/), [Where your footage actually goes when you edit on your phone](https://life2film.com/blog/where-your-footage-goes/), [GoPro Quik alternatives for iPhone: what each one actually does](https://life2film.com/blog/gopro-quik-alternative-iphone/), [Google Photos highlight video stuck processing? Make one, change the music, fix it](https://life2film.com/blog/google-photos-highlight-video/), [Travel recap video: how to make one from a week of phone clips, with the days in order](https://life2film.com/blog/travel-recap-video-app/), [How to make a year in review video on iPhone: the recap, the chronicle, and the one for Instagram](https://life2film.com/blog/year-in-review-video-iphone/), [How to make your own Memories video on iPhone, and what Photos will not let you change](https://life2film.com/blog/make-your-own-memories-video-iphone/), [Baby's first year video montage: how to make one from the clips you already have](https://life2film.com/blog/baby-first-year-video-montage/), [Birthday video montage from the clips on your phone: ideas, structure, and the one-tap version](https://life2film.com/blog/birthday-video-montage-from-your-phone/), [Christmas video montage from your phone: three ways, from one tap to a full edit](https://life2film.com/blog/christmas-video-montage/), [Edit video with an AI assistant: Claude Code, ChatGPT and Codex](https://life2film.com/guides/edit-video-with-ai-agents/), [How to edit video with Claude Code, step by step](https://life2film.com/guides/edit-video-with-claude-code/), [Can ChatGPT edit video? Yes, with Codex on your computer](https://life2film.com/guides/edit-video-with-chatgpt-codex/)
- [[project-superduperai]] — the company behind it
- [[privacy-as-architecture]] — on-device video processing, your memories stay yours
- [[filmcraft-agent-built-editor]] — an open Premiere-class editor written by agents in a month; why breadth is no longer the moat and judgment is
- [[weviscut-script-to-video-agent]] — Tencent's open 9B editing agent: one tool call per step over a shared state, and training data recovered from finished videos
- [[claude-subscription-boundary]] — why the in-app LLM key has to be BYOK on an API key, not a Claude subscription login
- [[neu-wave-ai-film-festival-2026]]: at the Neu Wave AI Film Festival (Santa Monica, Oct 2026) the shortage the stage named was directors, not generators, which is the layer Life2Film works on
- [[la-tech-week-video-agents-live-worlds-2026]]: two LA Tech Week evenings on 15 Oct 2026, agents that assemble a finished ad and live models that generate a world, with story and editing still the bottleneck
- [[offline-dream-instanternity-stanford-2026]]: Ljubljana philosophers at Stanford, Oct 2026; Kolenc answered my question (we are both authors and spectators of our lives, the stored gap breeds anxiety), Simoniti on the shot the story cannot explain and endings inside or outside time
- [[shot-detection-phone-footage-no-cuts]]: sixteen detectors and TransNetV2 on two hand-labelled phone days; zero cuts found at the beach, because a phone day is takes, not edits
- [[apple-on-device-agent-sgr]]: Apple's on-device 3B as the Life2Film agent: 11 of 24 plans right as free text, 24 of 24 with one schema and a code check (tuned; held-out batch started at 2 of 8)
- [[on-device-beat-tracking-downbeats]]: the montage's DSP beat tracker found downbeats at F 0.08; Beat This! ported to the iPhone reaches 0.846 on eight excerpts, and the app does not use it yet
