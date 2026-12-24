---
type: guide
kind: guide
title: "Skills for making films and music with an AI assistant"
description: "Every skill behind my travel films and tracks in one list: transcription, editing, publishing, mixing and audio-to-MIDI, with where each one lives and how to install it."
created: 2026-10-25
updated: 2026-12-24
tags: [creative, skills, video, music, agents]
publish: true
tools: [solo-transcribe, solo-video-edit, solo-stem-split, solo-youtube-channel, sdsp-skills, life2film-engine]
index_line: "Creative skills hub: solo:transcribe, solo:video-edit, solo:stem-split, solo:youtube-channel (solo-factory); sdsp-mix, superduper-song, sdsp-chain, audio-to-midi, track-teardown, vocal-mix, soundtrack, game-audio (superduper-dsp); life2film-engine (npm). What each does, where it lives, install"
audience: creative
cover: https://rustman.org/covers/creative-skills.webp
---

# Skills for films and music

A skill is a file of instructions the assistant loads when a task matches it: what to run, in
which order, and the mistakes not to repeat. Each one below grew out of real work, most rules
with the date of the bad result that taught them. They live in three places.

## Video: solo-factory

```bash
claude plugin marketplace add https://github.com/fortunto2/solo-factory
claude plugin install solo@solo --scope user
# other agents (Cursor, Codex, Gemini CLI): npx skills add fortunto2/solo-factory --all
```

| Skill | What it does | Story |
|---|---|---|
| `solo:transcribe` | Speech to text on your machine: large-v3 on the Mac's GPU, language per stretch of speech, `.srt`, word timings for editing, optional speaker labels | [[creative-video-transcribe]] |
| `solo:video-edit` | Footage to a film: the cut as a script, cutaways that match the words, the hook by eye, a critic pass, score and radio cleanup, masters for YouTube, Reels and messengers | [[creative-video-agent-cut]], [[creative-video-sound]], [[creative-video-shipping]] |
| `solo:video-reverse` | Take a finished video apart shot by shot (rea-video): filmed, AI, 3D or code, camera, light, sound, and a remake plan | [[creative-video-reverse-and-html]] |
| `solo:html-video` | Title cards, animated diagrams and promo shots from an HTML page, rendered to MP4 (HyperFrames) | [[creative-video-reverse-and-html]] |
| `solo:stem-split` | Split a song or a film's soundtrack into vocals, drums, bass and other with Demucs, on the Mac GPU (60 s of music in 8 s) | [[creative-video-sound]] |
| `solo:youtube-channel` | Upload from the terminal with two subtitle tracks, thumbnails, publish, link Shorts, read analytics | [[creative-video-shipping]] |

## Music: SuperDuper DSP

They install as one Claude Code plugin from the [repo](https://github.com/fortunto2/superduper-dsp):

```bash
claude plugin marketplace add https://github.com/fortunto2/superduper-dsp
claude plugin install superduper-dsp@superduper-dsp --scope user
# other agents: npx skills add fortunto2/superduper-dsp --all
```

The plugins installer from [[project-superduper-dsp]] also links the first four; use one route,
not both.

| Skill | What it does |
|---|---|
| `sdsp-mix` | Mix and master by measurement: who masks whom, kick and bass ducking, a pocket for the vocal |
| `superduper-song` | Build a track in REAPER on these instruments, with parameter maps and presets |
| `sdsp-chain` | Render plugin chains from the command line, no DAW, with loudness per stage. The travel films' scores are rendered this way |
| `audio-to-midi` | A recording to MIDI, checked before it is trusted. In the films it lifts the chords someone played on camera into the score ([[creative-video-sound]]) |
| `track-teardown` | Take a reference song apart and rebuild its feel |
| `vocal-mix` | A vocal chain, slot by slot |
| `sdsp-mash` | Mashups and cyphers from stems |
| `mic-compare` | Two microphones compared by numbers: response, noise floor, plosives |
| `soundtrack` | Music for a film or an ad from its cuts, or a cut plan from the music ([[project-opensoundtrack]]) |
| `game-audio` | Loops, stings and sound effects for a game, rendered locally and checked for loudness |
| `superduper-plugin` | Write a new plugin in this codebase |

How they work together in a session: [[creative-music-with-claude]].

## Analysis in your own code: life2film-engine

```bash
npm i life2film-engine
```

The analysis core of [[project-life2film]] as WebAssembly: beats, shot boundaries, frame quality,
OpenTimelineIO, in a browser tab or Node with no upload. The package ships its own `SKILL.md`, so
an agent that installs it also learns how to use it, including the one mistake to avoid: it
analyses, it does not decode or encode.

## Why skills and not one big prompt

A prompt is forgotten at the next session. A skill is loaded only when the task matches, stays
in git, and its rules are dated, so the next agent knows which ones were paid for and when. The
editing skill reached about 900 lines over one trip; the public version keeps the rules and drops
my paths.

## Ready to copy

The same methods as prompts and skills in the SuperDuperAI library:

- [Edit real footage into a film with the agent as the editor (/solo-video-edit)](https://superduperai.co/library/skill-video-edit/)
- [Transcribe audio and video locally with word timings (/solo-transcribe)](https://superduperai.co/library/skill-transcribe/)
- [Separate vocals, music and drums from a recording (/solo-stem-split)](https://superduperai.co/library/skill-stem-split/)
- [Upload, title, chapter and track videos on a YouTube channel (/solo-youtube-channel)](https://superduperai.co/library/skill-youtube-channel/)
- [Beat times and downbeats from a song in Node, with life2film-engine](https://superduperai.co/library/beat-times-and-downbeats-from-a-song-with-node/)
