---
type: guide
kind: guide
title: "Edit video with an AI assistant: a day of footage to a film"
description: "How I cut nine days in Chicago into films by talking to an AI assistant: speech transcribed on the Mac, the cut written as a script, ffmpeg renders, I keep the creative calls. Setup with two free skills, or Life2Film Studio for review."
created: 2026-10-18
updated: 2026-12-24
tags: [creative, video, montage, guide]
course_module: 6
course_order: 5
publish: true
listed_on: [life2film]
tools: [life2film-studio, life2film-engine, solo-video-edit, solo-transcribe]
index_line: "Edit video with Claude: nine Chicago days to films with solo:transcribe + solo:video-edit and ffmpeg; Studio 0.4 (studio-cli mcp over stdio, propose/accept, no auto-montage, beat tool or publishing) for review; what a cloud assistant receives; rules learned on bad cuts"
audience: creative
cover: https://rustman.org/covers/creative-video-with-claude.webp
---

# Edit video with an AI assistant

> Plain-language version with step-by-step setup for Claude Code, ChatGPT and Codex, in seven languages: [Edit video with an AI assistant on life2film.com](https://life2film.com/guides/edit-video-with-ai-agents/).

In September I spent nine days in Chicago with a DJI Osmo and two iPhones, 40 to 70 clips a day.
Each day became a 2 to 5 minute trailer and a 10 to 20 minute episode, and at the end a 55-minute
film of the whole trip, cut by theme. The assistant did the editing from my words. I watched,
judged and asked for changes.

```youtube
https://www.youtube.com/watch?v=rW5B6igCv4Y | The Chicago film: nine days cut by theme, scored with my own music
```

It was not one click: the first cut is almost always boring or out of sync, the third is good.
That is still far faster than editing by hand, and the boring part (watching every clip, finding the
beat, syncing subtitles) is gone.

## The tools

Two free skills from [solo-factory](https://github.com/fortunto2/solo-factory) do the work:
`solo-transcribe` turns speech into text with timings on the Mac, and `solo-video-edit` holds the
editing rules and the ffmpeg commands for cuts, sound and render. Beats and shot boundaries come from
the free `life2film-engine` package ([[creative-skills]]), which the assistant installs when it needs
them. In a terminal with
[Claude Code](https://claude.com/claude-code):

```bash
brew install ffmpeg
npx skills add fortunto2/solo-factory --skill solo-transcribe --skill solo-video-edit --global
```

**[Life2Film Studio](https://life2film.com/studio/)** is the window for looking at the cut: a free
timeline editor for Apple Silicon Macs (beta, 0.4). The assistant reads the film, looks at frames and
proposes edits, and nothing changes until you accept. It shows a score for each shot, but does not build the montage itself,
find the beat or publish. It talks to the assistant over stdio, with no port:

```bash
brew install --cask fortunto2/tap/life2film-studio
claude mcp add --scope user studio -- "/Applications/Life2Film Studio.app/Contents/MacOS/studio-cli" mcp
```

With the [agent skill](https://life2film.com/studio/agent/) installed, ask in plain words:

> Make a film from the folder ~/Movies/trip/day1 and propose a three-minute cut.

**What leaves the Mac.** The video files stay on your disk. A cloud assistant receives everything it
reads or looks at: transcripts, file names, command output, and each frame and contact sheet.

## How a day becomes a film

1. **One folder per day**, every camera in it. Take the shooting time from the file's metadata, not
   its name: my DJI names were an hour off and the cameras drifted apart.
2. **Analyse picture and speech.** About 20 minutes for 66 clips the first time, seconds after that.
3. **Read the day as text.** All the speech of the day in one file. Every film starts there: the
   assistant reads it like a scriptwriter and proposes the story.
4. **Cut the trailer**: voice as one continuous track, pictures on top. The episode is the same with
   a bigger budget and whole conversations kept.
5. **Look at the whole film as one picture.** A contact sheet of the full film shows a sunset among
   night shots, or three talking heads in a row, faster than watching it.
6. **Subtitles in two languages.** On YouTube as tracks; on Reels burned into the picture, because
   people scroll with the sound off.
7. **Publish private, watch on the phone, then make it public.**

The same way, a week in California became a trailer:

```youtube
https://www.youtube.com/watch?v=gYAVmXvZ7uw | San Francisco and Silicon Valley: the trailer
```

## Rules I learned on bad cuts

- **The cutaway shows what is being talked about.** Talking about the Bean, the Bean is on screen.
- **Never cover a shot where lips move.** Viewers read it as broken sync.
- **Open cold: 8 to 10 seconds of the best shots, then the hook.** Pick those shots yourself. The
  machine picks sharp and colourful, not interesting.
- **Live music stays one piece.** Cut it per shot and the beat restarts at every cut.
- **Music playing in the background is a copyright claim.** Car radio, a shop, a festival stage: one
  day got 10 claims. Strip it and put your own score under it.
- **Vertical clips go to Reels as they are.** Cropping wide shots blindly to 9:16 kept 5 faces of 37;
  following the faces kept 31.
- **Teach it your names.** Speech recognition turns unknown names into celebrities. Keep a word list
  for the trip and fix it once.

The technical side is in [[project-life2film]]. For the soundtrack, see
[[creative-music-with-claude]].

## Behind the app

For my own trip I mostly worked from the terminal with ffmpeg. The earlier Studio (0.3), which analysed a
folder and assembled a montage itself, is still on the
[release page](https://github.com/fortunto2/life2film-landing/releases). Four posts on what that month taught: [[creative-video-transcribe]] (speech as the timeline, two
languages, the GPU path), [[creative-video-agent-cut]] (the cut as a script, the critic, the trip
film), [[creative-video-sound]] (your own score, stripping the radio) and
[[creative-video-shipping]] (codecs, vertical crops, the hook and the cover). All the skills, video and music, are listed in
[[creative-skills]].
