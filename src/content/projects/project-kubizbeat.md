---
type: project
description: "Virtual jaw harp (kubyz/vargan) synthesizer for iPhone with a drum sampler and a step sequencer: a physics-based sound engine with Bashkir, Yakut and Vietnamese presets."
title: "KubizBeat — Bashkir kubyz instrument app"
created: 2025-03-01
updated: 2026-12-24
tags: [creative, project, ios, kubyz, music, culture, bashkir]
project_type: app
publish: true
source_url: "https://apps.apple.com/app/jaw-harp-synth/id6758465213"
app_store_id: "6758465213"
app_store_screenshots: [https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/92/87/97/928797e7-c6a8-95ac-c039-0d0e66299a9e/Simulator_Screenshot_-_iPhone_17_Pro_Max_-_2026-01-31_at_12.12.28.png/460x0w.webp, https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/4c/02/c2/4c02c21e-9219-63d9-f00d-488095708362/Simulator_Screenshot_-_iPhone_17_Pro_Max_-_2026-01-31_at_12.12.33.png/460x0w.webp, https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3d/c9/57/3dc95759-b5d7-4cc2-7be6-8bf412f268a7/Simulator_Screenshot_-_iPhone_17_Pro_Max_-_2026-01-31_at_12.31.55.png/460x0w.webp, https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/83/8c/ec/838cec29-07ad-946b-594b-1421dacfceb8/Simulator_Screenshot_-_iPhone_17_Pro_Max_-_2026-01-31_at_12.12.56.png/460x0w.webp, https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/13/ae/b8/13aeb850-3498-0c75-4ff6-2c87578a3567/Simulator_Screenshot_-_iPhone_17_Pro_Max_-_2026-01-31_at_12.13.01.png/460x0w.webp]
index_line: "KubizBeat: Bashkir kubyz instrument app, cultural preservation through tech"
cover: https://rustman.org/covers/project-kubizbeat.webp
---

# Jaw Harp Synth (KubizBeat)

Virtual jaw harp (kubyz/vargan) synthesizer for iOS. Play traditional instrument sounds with modern digital effects on your iPhone.

## Sound Engine

Physics-based synthesis capturing the overtone-rich timbres of real jaw harps. Multiple tuning presets from various regional traditions:

- **Bashkir kubyz** — the original inspiration, warm resonant overtones
- **Yakut khomus** — bright, metallic character
- **Vietnamese dan moi** — delicate, high-pitched harmonics

Around the harp there is a small beat machine: a sampler with nine pads (import WAV, CAF or SFZ, or record from the microphone), a 16-step sequencer at 60-160 BPM and a pattern generator.

## Interface

- **Touch controls** — tap to pluck, slide for pitch bending
- **XY pad** — morphs between five vowels, the way a player shapes the mouth
- **Designed for expressive playing** — not a toy, a real instrument

## Effects

Reverb, stereo delay and a limiter on the master.

## Why This Exists

Intersection of personal roots (Bashkortostan), technology, and cultural preservation. The kubyz is a traditional Bashkir instrument that most young people have never played. This app makes it accessible to anyone with an iPhone — no instrument needed, no teacher needed.

## Stack

Swift + SwiftUI + AudioKit, iOS 17 and later; version 1.2 since June 2026, free. The sound is made on the device and plays offline ([[privacy-as-architecture]]). No account; the app sends usage events (such as a launch) to our own analytics.

## Links

- [App Store](https://apps.apple.com/app/jaw-harp-synth/id6758465213)
- [Product page on SuperDuperAI](https://superduperai.co/products/jaw-harp-synth/)
- [[origin-story]] — roots in Bashkortostan
- [[one-pain-one-feature-launch]] — niche product: one instrument, one app
- [[portfolio-approach]] — niche cultural app in the portfolio
- [[creative-music-with-claude]] — playing the kubyz from REAPER through Claude, alongside the rest of the plugins
- [[project-superduper-dsp]] — the same kubyz physical-modeling engine ships as the **Kubyz** synth in the desktop CLAP plugin suite (Rust), reused from iOS into a DAW instrument
- [[project-kubyz-breaker]] — the kubyz on hardware: FM-1 firmware that chops recordings of a real kubyz into breaks, with the recordings as a free sound pack for your own music, commercial included (its [licence](https://github.com/fortunto2/kubyz-breaker/blob/main/breaks/LICENSE.md) forbids reselling the recordings as a pack)
