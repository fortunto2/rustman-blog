---
type: project
description: "AI platform that turns everyday moments into meaningful montages. Rust core (video-analyzer, 18 crates), an iPhone app live since August 2026 and Life2Film Studio, an agent-first video editor for Mac. The original dream since 2014; the first, web version had 1M+ registrations by 2021."
title: "Life2Film — turn everyday moments into meaningful montages"
created: 2014-01-01
updated: 2026-12-24
tags: [creative, project, ios, life2film, video, ai, montage, flagship, rust, wasm]
project_type: app
publish: true
source_url: "https://life2film.com"
index_line: "Life2Film hub (video theme): iPhone app live since 13 Aug 2026, Studio for Mac 0.4; free = films up to 1 min plus year-period films at any length, longer needs any Pro purchase (since 24 Nov 2026); chat agent = Apple on-device, our model (Pro Monthly/Yearly, one-time free allowance) or own key; map of engine evidence, craft, guides, video-model pages"
cover: https://rustman.org/covers/project-life2film.webp
---

# Life2Film

AI platform that automatically creates beautiful films from your everyday videos — selecting worthy moments, matching music, preserving memories and emotions.

**Status, December 2026:** Life2Film is the product that comes first. The iPhone app is live, Life2Film Studio for Mac is the agent-first editor where Claude reads the film and proposes cuts, and my own travel films are cut with it: [[creative-video-with-claude]], [[creative-video-agent-cut]].

> "Start collecting experiences, not money. You are the sum of your experiences... Only your memories and impressions don't lose their value"

<iframe width="100%" height="400" src="https://www.youtube.com/embed/HpqiNjCTVIU" title="LIFE.FILM — Turn Your Life to Film" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 8px; margin-bottom: 1.5rem;"></iframe>

## The Problem

- Only 1% of people upload to YouTube. Most recorded videos sit unwatched
- Storage fills up, memories fade. Children grow up as if they were never small
- Creating a nice montage takes hours of editing skill most people don't have

## The Solution

AI watches your videos, finds the best moments, adds music, and creates a film. No editing skills, no equipment, no budget. Minutes, not hours.

**Fractal Hypervideo** — combine multiple videos into one. Daily films → monthly → yearly. Dive into any moment infinitely deep, like a time machine for your life.

## Free and Pro (iPhone app, December 2026)

- **Free:** a film up to one minute, and a film of a year (the year or last-twelve-months period) at any length.
- **Pro:** a longer film of a day, a month or custom dates needs any Pro purchase (since 24 November 2026). Pro can also turn off the two-second Life2Film card at the end.
- **Chat agent (optional):** runs on Apple's on-device model, on our model with Pro Monthly or Yearly (every install gets a one-time free allowance), or with your own API key. What a cloud model receives: [Where your footage actually goes when you edit on your phone](https://life2film.com/blog/where-your-footage-goes/).

## Product and engine

1. **iPhone:** [Life2Film](https://apps.apple.com/app/id6761656888), live in the App Store since 13 August 2026. Android later.
2. **Mac:** [Life2Film Studio](https://life2film.com/studio/) 0.4, a free agent-first timeline editor for Apple Silicon (`brew install --cask fortunto2/tap/life2film-studio`). Claude or another agent reads the film, looks at frames and proposes cuts you accept ([how to connect](https://life2film.com/studio/agent/)). Sound runs through live CLAP plugins ([[project-superduper-dsp]]). The earlier 0.3 did the analysis and montage on the Mac.
3. **Core:** `video-analyzer`, a Rust workspace of 18 crates (scene, audio and beat analysis, frame quality, a director that plans the montage, OpenTimelineIO, speech-to-text), bridged to Swift. The analysis core is also [life2film-engine on npm](https://www.npmjs.com/package/life2film-engine) as WebAssembly. An earlier web version is retired.

## What the evidence says about the engine

- Shots: a phone day is takes, not cuts, so shot detectors find almost nothing ([[shot-detection-phone-footage-no-cuts]]).
- Beats: in August 2026 the montage's DSP tracker scored F 0.08 on downbeats; a ported neural model reached 0.846 on eight excerpts and the iPhone montage does not use it yet ([[on-device-beat-tracking-downbeats]]).
- On-device agent: Apple's 3B model got 11 of 24 plans right as free text and 24 of 24 with a schema and a code check, tuned; the held-out batch started at 2 of 8 ([[apple-on-device-agent-sgr]]).
- Learned taste: a one-day agent prototype showed one learned rule and never measured that the second cut is better ([[neon-personal-agents-life2film-director-2026]]).

## Vision

From [life2film.com/about](https://life2film.com/about): a **Life Calendar** (90 years × 52 weeks, one cell per recorded week), collaborative films from a group's clips, and **Fractal Hypervideo**, where daily films combine into monthly and yearly ones you can dive into, like a time machine for your life. Also in that vision: **LifeGO**, geotag gamification
where filming in rare places earns more, and a creator ecosystem with Creator, Director, Editor,
Musician, Sponsor and Moderator roles.

## The Story

The first version, a website started in 2014, passed 1M registrations by 2021, nearly all from search, but the technology wasn't ready, and that version closed in 2021. It was Python plus Yahoo's [hecate](https://github.com/yahoo/hecate). Life2Film is rewritten from scratch in Rust around the same idea, mobile first: one core for every platform, Swift for the native UI, and a strict type system that agents work well with. SuperDuperAI is the second chapter. More: [[origin-story]].

> "Rust — the programming language and my short name (Rust'am). With agents, the more typed and strict the language, the better. Python is for humans — but IDEs aren't needed anymore."

## Map of the video pages

- **How films are made:** [[auto-montage-principles]], [[creative-video-with-claude]], [[creative-video-agent-cut]], [[creative-video-transcribe]], [[creative-video-sound]], [[creative-video-shipping]], [[creative-video-reverse-and-html]], [[code-driven-explainer-video-stack]], [[rive-for-video-motion]], [[creative-skills]], [[filmcraft-agent-built-editor]], [[weviscut-script-to-video-agent]]
- **Guides:** [What each Life2Film preset does: Just a film, Summary, Reels, Travel, Chronicle, Birthday, New Year, Vlog](https://life2film.com/blog/life2film-presets/), [Cut video to the beat automatically, free in the browser (or by hand)](https://life2film.com/blog/cut-video-to-the-beat/), [Auto beat sync: how CapCut, Filmora and the automatic apps place cuts on the music](https://life2film.com/blog/auto-beat-sync-apps/), [The automatic montage tools that came and went](https://life2film.com/blog/automatic-montage-tools/), [Where your footage actually goes when you edit on your phone](https://life2film.com/blog/where-your-footage-goes/), [GoPro Quik alternatives for iPhone: what each one actually does](https://life2film.com/blog/gopro-quik-alternative-iphone/), [Google Photos stuck on Processing video? Fixes, and how to make a highlight video](https://life2film.com/blog/google-photos-highlight-video/), [How to make your own Memories video on iPhone, and what Photos will not let you change](https://life2film.com/blog/make-your-own-memories-video-iphone/), [Travel recap video: how to make one from a week of phone clips, with the days in order](https://life2film.com/blog/travel-recap-video-app/), [How to make a year in review video on iPhone: the recap, the chronicle, and the one for Instagram](https://life2film.com/blog/year-in-review-video-iphone/), [Baby's first year video montage: how to make one from the clips you already have](https://life2film.com/blog/baby-first-year-video-montage/), [Birthday video montage from the clips on your phone: ideas, structure, and the one-tap version](https://life2film.com/blog/birthday-video-montage-from-your-phone/), [Christmas video montage from your phone: three ways, from one tap to a full edit](https://life2film.com/blog/christmas-video-montage/), [Edit video with an AI assistant: Claude Code, ChatGPT and Codex](https://life2film.com/guides/edit-video-with-ai-agents/), [How to edit video with Claude Code, step by step](https://life2film.com/guides/edit-video-with-claude-code/), [Can ChatGPT edit video? Yes, with Codex on your computer](https://life2film.com/guides/edit-video-with-chatgpt-codex/)
- **Generative video models:** [Seedance AI: From 1.0 to 2.6, Prompts and Pricing (2026)](https://superduperai.co/blog/seedance-ai), [[seedance-2-5-prompting]], [How the top AI films prompt Seedance: 4,446 open prompts, read](https://superduperai.co/blog/higgsfield-seedance-prompts-2026), [[ai-film-cost-higgsfield-2026]], [Kling 2.1 in 2026: Length, Audio, Price, and What Replaced It](https://superduperai.co/blog/kling-2-1), [Hailuo AI in 2026: MiniMax H3, Hailuo 02 and 2.3 Guide](https://superduperai.co/blog/hailuo-ai), [Veo 3 Prompts: How to Use Veo 3 and 3.1 (2026 Guide)](https://superduperai.co/blog/veo3), [Midjourney Video Prompts (2026): V1 Guide, Length, Cost](https://superduperai.co/blog/midjourney-v1-video), [GPT Image 1 Is Retired: GPT Image 2 and 2.5 Guide (2026)](https://superduperai.co/blog/gpt-image-1), [Google Imagen 4 vs Nano Banana: Specs and What Replaced It](https://superduperai.co/blog/google-imagen-4)
- **Events:** [[la-tech-week-video-agents-live-worlds-2026]], [[neu-wave-ai-film-festival-2026]], [[offline-dream-instanternity-stanford-2026]]
- **Around it:** [[project-superduperai]], [[privacy-as-architecture]], [[apple-on-device-ai]], [[claude-subscription-boundary]]
