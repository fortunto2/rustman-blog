---
type: guide
kind: guide
title: "Take any video apart, then make one from HTML: two starred repos turned into skills"
description: "rea-video breaks a finished video into shots and says how each was made; HyperFrames renders video from a web page. What each did on a real clip, where it was wrong, and the two skills I built on them."
created: 2026-11-25
tags: [creative, video, skills, agents, open-source, github-stars]
publish: true
feed: true
audience: creative
tools: [solo-video-reverse, solo-html-video, solo-ad-video, solo-video-edit]
source_url: "https://github.com/JuneYaooo/rea-video"
index_line: "rea-video (13,140 stars in <1 month, Apache-2.0) + HyperFrames (47,037 → 89,777 stars, 8 Sep → 25 Nov 2026) as solo:video-reverse and solo:html-video: measured runs (162 s CPU breakdown of a 29 s clip, filmed clip mislabelled '3D render 100%' without a vision model; 6 s 1080x1920 card in 21-26 s, byte-identical re-render), reverse → remake loop"
cover: https://rustman.org/covers/creative-video-reverse-and-html.webp
---

# Take any video apart, then make one from HTML

One Instagram reel showed two repos side by side: one that tells you how a video was made, one
that makes video out of a web page. Both are on GitHub, both open source, and both gained tens of
thousands of stars this autumn. I ran each on a real clip and
wrapped them as skills, so the assistant knows the commands and the traps without me.

**Short version**

| | rea-video | HyperFrames |
|---|---|---|
| What it does | Breaks a finished video into shots: filmed, AI, 3D or code; camera, light, grade, sound; how to remake it | Renders an HTML page with timed elements into an MP4 |
| GitHub stars | 13,140 on 25 Nov 2026, repo created 29 Oct | 47,037 on 8 Sep → 89,777 on 25 Nov |
| Licence | Apache-2.0 | Apache-2.0 |
| My test | 29 s talk clip, 162 s on CPU | 6 s vertical title card, 21-26 s |
| Where it fooled me | Called a filmed clip "3D render 100%" | Nowhere in output; a few layout traps |
| Skill | `solo:video-reverse` | `solo:html-video` |

## Why stars are the signal here

I read star counts as a map of where people are building, not as a quality mark. HyperFrames
almost doubled in eleven weeks: 47,037 when I first wrote about it in
[[agent-native-format-choice]], 89,777 today. rea-video went from nothing to 13 thousand in under a
month. Both numbers come from the GitHub API on the day, not from a README badge. Since July,
GitHub shows who starred when only to a repo's owners (see [[github-top-100-agentic-shift]]), so a
growth curve for someone else's repo now has to be built the old way: write the number down with
its date, as above.

Both repos ship instructions for agents with the code. rea-video says, in effect, "tell your agent
to install this and break down the video". HyperFrames ships its own agent skills. Video tools are
now written for the assistant first and the person second.

## rea-video: how was this made?

```mermaid
flowchart LR
  A[finished video] --> B[shots and cuts]
  B --> C[per shot: filmed / AI / 3D / code]
  C --> D[camera, light, grade, captions]
  A --> E[sound split into stems]
  D --> F[VIDEO.md + report.html]
  E --> F
  F --> G[remake plan]
```

Install is one line with `uv` (70 s):

```bash
uv tool install --python 3.12 "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"
```

On a 29-second 720p talk clip the breakdown took 162 s on CPU, most of it splitting the sound into
stems. Out came a `VIDEO.md` package, an HTML report, a storyboard image and the stems, 20 MB in
total. `VIDEO.md` is written for an agent to read in layers: a short card with the verdict and its
confidence, then a map of which file holds what and how many tokens it costs, then one line per
shot:

```text
#02 8.5-12.3 | camera smooth move | made~ 3D render 62% | remake G2
```

**Where it was wrong.** Without a video model attached (it can use Gemini or Doubao with your key),
it judged my plainly filmed clip "3D render 100%". Its own review step exists for this: a viewer
who can see the frames, here the assistant, marks the uncertain shots, and the tool rewrites the
verdict. After that review all six shots read "live action". The skill makes that review mandatory,
because the first verdict is a guess. Two smaller traps: `--lang en` has to be given twice, and it
keeps a settings file in your home folder.

What it is for: take an ad that works, learn how it was shot, and remake its structure for your
own product. The breakdown goes straight into `solo:ad-video`, and a shot list from it can guide a
cut in `solo:video-edit`.

## HyperFrames: video from a web page

A composition is an ordinary HTML file. Each element says when it appears and for how long
(`data-start`, `data-duration`); the animation is CSS or GSAP. The tool opens the page in a
headless Chrome, steps through it frame by frame and hands the frames to FFmpeg.

```bash
npx -y hyperframes@0.9.94 render promo -q standard -o out.mp4
```

A 6-second 1080x1920 title card took 21-26 s and came out at 800 KB. The first run is slower,
about 70 s, because it downloads its own Chrome (~230 MB). Two renders of the same page were
byte-identical, so a rendered clip can be tested like code: change the page, compare the frames.

The traps that cost me a render:

- **Frame 0 must not be empty.** Platforms use it as the thumbnail, and the linter refuses a blank one.
- **Animate `scale`, not `width`.** Every element is drawn in a full-frame box, so `width: 0` still
  shows full width.
- **Animating letter spacing or other layout properties** is a lint error.
- **Masks that reveal text clip it** unless the text has padding.
- **GSAP comes from a CDN** in the starter; download it next to the page for offline or tested builds.

What it is for: title cards, animated diagrams, app-store previews, kinetic captions. Clips that
go into a cut as finished pieces. What it is not for: overlays inside an editor that must stay
editable on the timeline. Once rendered, they are pixels. That is why we kept it out of the
Life2Film Studio timeline.

## The loop between them

```mermaid
flowchart LR
  R[reference ad] -->|solo:video-reverse| P[shot list + remake plan]
  P -->|filmed shots| E[solo:video-edit]
  P -->|graphic shots| H[solo:html-video]
  E --> M[your version]
  H --> M
  M -->|solo:ad-video scores it| S[ship]
```

Take a video apart, film what was filmed, rebuild in HTML what was built in code, and score the
result before it goes out.

## Install

```bash
claude plugin marketplace add https://github.com/fortunto2/solo-factory
claude plugin install solo@solo --scope user
# then: "разбери этот ролик по кадрам: ad.mp4" or "сделай анимированную заставку 6 секунд, вертикальную"
```

The other video skills are in [[creative-skills]]. How I edit real footage with the assistant is in
[[creative-video-with-claude]].

## Learned from

- rea-video run, 25 Nov 2026: 29 s filmed clip, CPU only, no vision model.
- HyperFrames render, 25 Nov 2026: CLI 0.9.94, 6 s 1080x1920 card, two byte-identical renders.
- Star counts: GitHub API, 8 Sep and 25 Nov 2026.
