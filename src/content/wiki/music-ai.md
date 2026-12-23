---
type: hub
title: "Music AI and voice: our engine, the generators, what was run"
description: "Which music or voice source we use for which job: our own OpenSoundtrack engine, the generators we ran, the ones we only read about, and the local tools for notes, stems and beats."
created: 2026-11-12
updated: 2026-12-24
tags: [hub, music, audio, voice, generation, midi, stems, ace-step]
publish: true
index_line: "Hub: music and voice, which source for which job. Own first: OpenSoundtrack + sdsp-chain synths (Life2Film gallery, known defects piano-warm stereo/top, 4/4 only). RUN: ACE-Step 1.5 and ACE Music v1 Flash on Kaggle T4 (no AI vocals in the film), ElevenLabs Music bake-off, one Suno demo. ElevenLabs banned for a music library. Voice: VoxCPM2 local, Cartesia live, ElevenLabs presets of Rustam's voice; STT GigaAM ru, Parakeet en/es, Whisper tr/hi"
cover: https://rustman.org/covers/music-ai.webp
---

# Music AI and voice

## Our own engine first

[[project-opensoundtrack]] writes music from a film's plan and derives the cuts from it, rendering on [[project-superduper-dsp]] instruments. The agent route is the `soundtrack` skill, or Studio for a film.

The Life2Film app gallery (public manifest, read 24 Dec 2026) holds 12 songs marked as ours, six seasonal ones first, and six "Create music" themes are on the server for app 1.34 and later. Its four carols made on 17 Dec are our own CC0 renders on `sdsp-chain` synths.

Known defects and limits (18 to 22 Dec 2026):
- `piano-warm` renders are nearly uncorrelated in stereo (3-4 dB lost in mono mids) with nothing above 13 kHz. Narrowing the master is a workaround; the style is still to be fixed.
- `sketch` is 4/4 only, so 3/4 carols wait for a waltz groove.
- Renders with Salamander piano samples (CC BY) or drum packs of unconfirmed rights stay out of the gallery.
- A loudness number is not a listen: measure stereo and mono loss too, then play it.

## Which source for which job

| Job | Use | Not |
|---|---|---|
| Track under a film cut to the music | OpenSoundtrack | |
| Track in an app's catalogue | ours; ACE-Step, ACE Flash or paid Suno pass the licence read | ElevenLabs: music library banned ([[ai-music-licences-for-app-catalogues]]) |
| Instrumental idea | ACE Flash or ACE-Step on a Kaggle T4 | the laptop, untested |
| Song with vocals | a human voice | AI vocals in Life2Film's year film: rejected by ear |
| Developing a guitar theme | a Suno demo as the base, then own parts ([[creative-guitar-2015-to-song]]) | |
| Promo film | ours, or ElevenLabs Music baked into the film | |

## What was run

- **ACE-Step 1.5 and ACE Music v1 Flash** (14 Dec, Kaggle T4, five briefs): instrumentals rated well but with audible neural artifacts; Flash vocals sounded generated at once. Numbers in [[neural-music-tells]].
- **ElevenLabs Music** against our renders (18 Dec): the tell was soft drum transients; same page.
- **Suno**: one demo behind the guitar case study. Its lane in both bake-offs was not run.

## Read, not run

- **ACE Music v1** ([acemusic.ai](https://acemusic.ai/acemusic-v1/), ACE Studio): closed and hosted. Read 12 Nov 2026: free plan 20 credits a day with no downloads or commercial rights, paid from $7.90 a month billed yearly. It has no public API (reported by AlphaSignal), so it cannot go into a pipeline.
- **ACE-Step** is the separate open model (MIT, co-led with StepFun) runs under 4 GB of VRAM (vendor figure) and on a Mac through MLX per its README. acemusic.ai offers free unlimited ACE-Step generation with MP3 download, commercial use included (read 12 Nov 2026).
- **ACE Music v1 Flash** weights are public since 12 Dec 2026, with MLX 4-bit and 8-bit folders (about 13 GB of disk, from 8 GB of GPU memory, per the model card, 24 Dec). Its licence needs a separate agreement above USD 500k revenue or for a music-generation service.
- Other generators: the [vocal leaderboard](https://artificialanalysis.ai/music/leaderboard/vocals) moves monthly, so no ranks are kept here.

## Voice: which engine for which job

| Job | Engine |
|---|---|
| Voice-over or clone on the Mac | VoxCPM2 ([[local-models-now]], [[local-voice-agent-mac]]) |
| Live talk with the agent | Cartesia Sonic 3.6 while the grant lasts (decided 18 Nov, [[cartesia]]); local VoxCPM2 offline and for replies that should not reach a third party |
| Stock voice-over in a Studio film | Cartesia (grant) |
| Rustam's own voice in videos | ElevenLabs. Default for films on his channels: `lib:voices/rustam` in Studio's library (change the pick there). Named alternatives, chosen by ear (19 Dec): `rustam-calm` for explainers, `rustam-ads` for ads |
| Transcript of a recording or footage | `solo:transcribe` (mlx-whisper large-v3) |
| Studio read-back and live talk | GigaAM v3 for Russian, Parakeet v3 for English and Spanish (Studio: Whisper for Turkish and Hindi), measured 6 Dec on synthetic voices |

## Notes, stems, rhythm

- **Audio to MIDI** (`audio-to-midi` skill), same 3:12 recording on Apple Silicon: MuScriptor medium, full mix per instrument, 52 s (weights CC BY-NC, not for a product); Basic Pitch, one polyphonic track, 35 s (Apache-2.0); SwiftF0, one line, 1 s (our Core ML port; CC-BY-4.0 source, so a product must attribute it). On a Gesaffelstein teardown MuScriptor got tempo and kick grid right, but velocities and durations were wrong: trust onsets only.
- **Stems**: `solo:stem-split` (Demucs, four stems, about 4 minutes per 20 minutes of audio), used in [[creative-video-sound]].
- **Beats**: [[on-device-beat-tracking-downbeats]] (downbeat F 0.080 for a DSP detector, 0.846 for Beat This!); `solo:music-reels-cut` cuts a clip to the beat.

## Making and ideas

[[creative-music-with-claude]] (REAPER with an assistant), [[project-kubizbeat]], [[adaptive-music-model]], [[connectome-as-instrument]], [[glicol-live-coding]].

## Open

1. Does the remake route (generated idea, stems, MIDI, our instruments) sound good enough? One take, not rated.
2. Do ACE Flash weights run well on the M5?
