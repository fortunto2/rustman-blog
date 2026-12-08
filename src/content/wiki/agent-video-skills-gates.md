---
type: concept
title: "Agent video skills: the good ones invest in gates, not generators"
description: "Sixteen popular open-source skills that make Claude a video maker, read file by file: what separates the useful ones is a check that can fail the film, not the model that draws it."
created: 2026-12-08
tags: [video, agents, skills, quality-gates, hyperframes, ffmpeg, mcp]
publish: true
cover_number: "16"
cover_label: "video skills read, gates compared"
index_line: "16 agent video skills read (OpenMontage 86k, HyperFrames 97k, lemo-opuscar 27k, video-shotcraft 26k, brag 24k, ffmpeg-skill 15k, huashu-art-motion, vox-director, Blender MCP 38k, sculta, hallmark 68k...). Stars measure reach, not quality. Worth taking: motion/blank-run gates on the final MP4, storyboard lint before code, reading-time hold check, TTS->ASR round trip, clean-context reviewer with 'cannot verify' + proposed fix, cost estimate + --yes, typed ffmpeg ops with refusal list. Blender MCP = exec() on unauthenticated localhost socket"
learned_from: "Reading the repos with gh, 08.12.2026; three viral Instagram/Threads lists of 'Claude video skills'"
cover: https://rustman.org/covers/agent-video-skills-gates.webp
---

# Agent video skills: the good ones invest in gates, not generators

## Definition

A video skill is a set of instructions and scripts that turns a coding agent into a video maker:
a topic or a product goes in, an MP4 comes out. In late 2026 three viral lists named sixteen of
them, with 3k to 97k GitHub stars each. I read the code of all sixteen, not the READMEs.

## Rule

Judge a video skill by what can **fail** its film, not by what draws it. The generators are the
same few models and the same HTML or Remotion renderers everywhere; the difference is whether a
script reads the finished file and refuses to ship it.

The checks worth having, each seen in at least one repo:

| Check | What it measures | Seen in |
|---|---|---|
| Motion gate on the final MP4 | share of frames that move, motion per second, blank runs of 0.3 s or more | huashu-art-motion `film_gate.py`, huashu-motion `om qa` |
| Storyboard lint before any code | no abstract objects, no text-led first or last shot, short on-screen text | huashu-art-motion `storyboard_lint.py` |
| Reading-time hold | every caption stays at least letters/15 + 1.5 s | lemo-opuscar `readcheck.mjs` |
| TTS round trip | the voice-over transcribed back and compared, numbers by value | lemo-opuscar `asr_check.py` |
| Slideshow risk and delivery promise | a plan scored before money is spent; "motion-led" means most cuts really move | OpenMontage |
| Clean-context reviewer | a fresh agent sees only the artifacts, may answer "cannot verify", and every serious finding carries a proposed fix | video-shotcraft, OpenMontage, anything2explainer |
| Cost gate | a price estimate before generation, `--yes` to spend, a cheap still re-rolled before paying to animate it | vox-director, OpenMontage |
| Typed tool contract | ffmpeg as named operations with a refusal list instead of free-form arguments | ffmpeg-skill |

```mermaid
flowchart LR
  A[topic or product] --> B[treatment + storyboard]
  B -->|storyboard lint| C[cost estimate]
  C -->|--yes| D[render]
  D --> E[final MP4]
  E -->|motion gate, hold check, ASR round trip| F[clean-context review]
  F -->|pass| G[ship]
  F -->|fail + proposed fix| B
```

## Exceptions

- **A self-scored rubric is not a gate.** "Score above 90" judged by the same agent that made the
  film passes almost everything. A gate measures pixels, audio or text with a script.
- **Stars measure reach.** Several repos got 13k to 86k stars in days or weeks after a viral post;
  one is a single author's six-day-old rewrite. Read the tests, not the badge.
- **Borrowed thresholds are uncalibrated.** A motion floor tuned on painted art films will fail a
  calm product demo. Run any gate on two of your own films before trusting its number.

## Numbers

- HyperFrames 97k, OpenMontage 86k, hallmark 68k, Blender MCP 38k, lemo-opuscar 27k,
  video-shotcraft 26k, brag 24k, ffmpeg-skill 15k, sculta 13.5k stars on 08.12.2026.
- vox-director's own price table: about $0.08 a keyframe, $0.13 an animated shot, $0.015 narration,
  $0.11 music, so roughly $3 for a 60-second film before re-rolls.
- OpenMontage: $2 default budget, $1.33 for a 60-second short on Kling.
- ffmpeg-skill's own benchmark: 71/72 tasks with the skill against 66/72 with plain ffmpeg, one run.

## Safety note

The most-starred 3D bridge, Blender MCP, runs agent-written Python with `exec()` inside Blender and
listens on localhost with no authentication, so any local process can drive it. Its safe mode is an
allowlist its own docstring says is not a sandbox. A local MCP bridge that executes code should
demand a token. sculta takes the other road: a closed modelling language with four tools and file
access only under an allowed directory.

## Learned from

Read with `gh` and shallow clones, nothing executed, 08.12.2026. Engines by shot type are in
[[code-driven-explainer-video-stack]]; the skills I use are in [[creative-skills]]; taste skills
such as hallmark sit in [[agent-toolkit-landscape]].
