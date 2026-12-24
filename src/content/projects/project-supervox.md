---
type: project
title: "SuperVox — voice pipeline toolkit for Rust"
description: "Voice-powered productivity TUI: live call assistant with real-time subtitles, post-call analysis, agent chat with history. STT, VAD, TTS in Rust."
created: 2026-03-01
updated: 2026-12-24
tags: [project, open-source, rust, voice, tui, ai, stt]
project_type: tool
publish: true
source_url: "https://github.com/fortunto2/supervox"
github: fortunto2/supervox
index_line: "SuperVox: voice-powered productivity TUI. Live call assistant, post-call analysis, agent chat. Rust + OpenAI Realtime STT"
cover: https://rustman.org/covers/project-supervox.webp
---

# SuperVox

Voice-powered productivity TUI. Live call assistant + post-call analysis + agent chat. All in Rust.

```bash
brew install fortunto2/tap/supervox   # Apple silicon Mac, release 0.7.2 (2026-03-20)
```

It is not on crates.io (checked 2026-12-24). Building the current source needs
[rust-code](https://github.com/fortunto2/rust-code) checked out at `../../shared/rust-code`
relative to the clone, so a fresh clone alone does not build.

## Modes

| Mode | What it does |
|------|-------------|
| `supervox live` | Real-time subtitles, translation, rolling summary, audio recording |
| `supervox analyze <call.json>` | Post-call summary, action items, follow-up draft |
| `supervox agent` | Chat with call history, search across past calls |
| `supervox calls` | Browse past calls, open any in Analysis mode |

## Key Features

- **Live mode** — real-time STT with speaker labels (You: cyan, Them: yellow), rolling summary during call
- **Analysis** — LLM-powered summary, action items, mood, themes. Generate follow-up email with one key
- **Agent chat** — conversational search across all past calls
- **Audio recording** — Opus (mono, about 11 MB an hour) saved alongside transcripts; WAV when ffmpeg with Opus is not installed
- **Export** — markdown, JSON, clipboard. Play back recordings
- **Local LLM** — `--local` flag uses Ollama instead of cloud

## TUI Keybindings

| Key | Action |
|-----|--------|
| `r` / `s` | Start/stop recording (Live) |
| `f` | Generate follow-up email (Analysis) |
| `c` / `C` | Copy analysis / follow-up to clipboard |
| `p` | Play audio recording |
| `h` | Open call history |
| `?` | Help overlay |

## Stack

Rust 2024 edition. OpenAI Realtime API for STT. macOS system audio capture (`system-audio-tap`). Ratatui TUI. Local Ollama support.

## Links

- [GitHub](https://github.com/fortunto2/supervox)
- [[project-rust-code]] — same TUI approach (ratatui + Rust)
- [[schema-guided-reasoning]] — structured outputs for call analysis
- [[privacy-as-architecture]] — recordings are stored locally; live transcription uses OpenAI unless you run `--local` (Ollama and Whisper)

## With Claude Code

SuperVox's live stream was the ears of the first version of a voice conversation with Claude Code
([[local-voice-agent-mac]]); an agent follows a meeting through a Monitor on
`~/.supervox/live/current.jsonl`. The next step is SuperVox as a Claude Code channel, pushing each
finished stretch of a meeting into the session on its own: [[claude-code-channels]].
