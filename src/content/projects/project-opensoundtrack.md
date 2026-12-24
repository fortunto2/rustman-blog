---
type: project
description: "OpenSoundtrack: an open JSON format and a Rust tool that write music for a film and derive the cuts from that music, or bend music to an existing cut. Exports to REAPER and OpenTimelineIO, renders on the SuperDuper DSP instruments, deterministic by seed."
title: "OpenSoundtrack — music and cuts from one plan, in Rust"
created: 2026-12-07
updated: 2026-12-24
tags: [creative, project, open-source, rust, music, soundtrack, video, editing, reaper, otio, agents]
project_type: tool
app_category: MultimediaApplication
publish: true
source_url: "https://github.com/fortunto2/superduper-dsp/tree/main/crates/soundtrack"
github: fortunto2/superduper-dsp
index_line: "OpenSoundtrack: an open format + Rust CLI where one dramaturgy drives both music and cuts. Templates (ad-15/30, reel-60), 13 styles, REAPER and OTIO round trip, re-stem an existing REAPER project onto a new length"
cover: https://rustman.org/covers/project-opensoundtrack.webp
---

# OpenSoundtrack

One plan drives both the music and the edit. A template says what a piece does section by section: intro, build, hit, drop, outro. `soundtrack` writes music for that plan on our own instruments, and the cut plan comes **from the music**. Every section change and every hit becomes a slot boundary, so the shots an editor or an agent drops into the slots already land on the downbeats. When the film exists first, `fit-music` bends the music to it, and `fit-cuts` moves proposed cuts onto the grid.

It is the Rust package `opensoundtrack` in the [[project-superduper-dsp]] repository (`crates/soundtrack`), and it renders through the same plugins, so a track sounds the same in a DAW, in Studio and offline.

## What it does

- **Write music to a plan.** `realise ad-30 --theme theme.json --length 30` writes the arrangement in layers: harmony first, then bass on the chord roots, then the theme's motif restated, then drums for each section's energy. Each layer has its own seed, so `regen --layer melody` rewrites the melody and leaves the rest byte for byte.
- **Cut to the music.** From one arrangement it derives `grid.json` (bars, downbeats, phrases, chords, hits) and `plan.json` (slots `chorus.3`: shot or hold, opens on a hit or not, start and end in seconds). Change the tempo or double a chorus, and the plan re-derives: slot ids stay, times move, a placed shot stays in its slot.
- **Fit music to a film.** `fit-music --form film.form.json` and `fit_tempo_to_hits` solve the tempo so named beats land on given seconds: a cut, a reveal, the logo.
- **Edit in REAPER, keep the format.** `rpp export` writes tracks, notes, FX with params, sidechains and regions; `rpp diff` reads what changed in REAPER as typed commands; `rpp import` brings it back. REAPER edits, it never renders.
- **Re-stem a finished track.** `soundtrack-restem project.rpp --length 125` re-arranges an existing REAPER project's stems on bars to a new length, mixes them through `sdsp-chain` and writes `grid.otio` for the editor. The [[project-superduper-dsp]] trailer was cut this way, on a track of mine.
- **OpenTimelineIO out.** `grid.otio` and `plan.otio` open in any OTIO-aware editor.

## The format

Every file carries `"opensoundtrack": "0.1"` and a `kind`: `brand`, `template`, `arc`, `arrangement`, `grid` or `plan`. A pattern stores notes as scale degrees, so a melody survives a key change; a note outside the scale stays as a degree plus an accidental and is never rounded. Unknown keys pass through untouched, so Studio, an agent or a newer writer can add fields without this tool dropping them. Every file starts with a `summary` of at most 80 words and puts a label beside each number (`bpm` and `bpm_label`, `energy` and `energy_label`), so an agent reads what a file means before it reads numbers.

Music lives in beats, film in seconds, and the tempo map is the only bridge between them. A **musical** marker is pinned to a beat and moves when the tempo changes; a **film** marker is pinned to a second and the music moves under it.

Every edit is a typed command (`set_chords`, `duplicate_section`, `ramp_tempo`, …). A command that fails changes nothing, and `undo` restores the earlier bytes exactly.

## Styles and templates

Styles are data, one TOML each: house, techno-drive, lofi, hiphop, afro, pop, cinematic, epic-trailer, synthwave, ambient, corporate, piano-warm, folk-kubyz. A style holds progressions per section role, cadences, bass rhythms, melody cells, drum bars per energy, and the mix chain with a kick-keyed pump. Templates: `ad-15`, `ad-30`, `product-reveal`, `reel-60`, plus `arc --from-script` for a film with its own script.

## Try it

On crates.io: [opensoundtrack](https://crates.io/crates/opensoundtrack).

```bash
cargo install opensoundtrack                     # the soundtrack CLI
git clone https://github.com/fortunto2/superduper-dsp && cd superduper-dsp
cargo run -p opensoundtrack -- templates
cargo run -p opensoundtrack -- realise ad-30 --theme theme.json --length 30 --out out/
cargo run -p opensoundtrack -- rpp export out/arrangement.json      # open it in REAPER
```

The format is specified in one versioned document, [OpenSoundtrack 0.1](https://github.com/fortunto2/superduper-dsp/blob/main/crates/soundtrack/SPEC.md), with a [JSON schema](https://github.com/fortunto2/superduper-dsp/blob/main/crates/soundtrack/schema/opensoundtrack.json) that every shipped example is tested against. Every command: [docs/open-soundtrack.md](https://github.com/fortunto2/superduper-dsp/blob/main/docs/open-soundtrack.md). For agents there is a `soundtrack` skill in the plugin's `agent-skills`.

## Where it is going

- A repository of its own. The crate is on crates.io since 21 December 2026 (0.1.0) and the spec is versioned apart from the plugins; the move comes after the render core is a library.
- The render core in pure Rust for iOS and the web (wasm), deterministic by seed, with no plugin loading in the render path. Third-party plugins stay a desktop extra.
- More styles from real tracks: a REAPER snapshot of a finished mix becomes a style (`style-from-snapshot`).

## Connections

- [[project-superduper-dsp]] — the plugins it renders with, and the repository it lives in.
- [[creative-video-with-claude]] — the travel films whose music started this.
