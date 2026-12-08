---
type: concept
title: "Agent video skills: the good ones invest in gates, not generators"
description: "Sixteen popular open-source skills that make Claude a video maker, read file by file: what separates the useful ones is a check that can fail the film, not the model that draws it."
created: 2026-12-08
tags: [video, agents, skills, quality-gates, hyperframes, ffmpeg, mcp]
publish: true
cover_number: "16"
cover_label: "video skills read, gates compared"
index_line: "16 agent video skills read (OpenMontage 86k, HyperFrames 97k, lemo-opuscar 27k, video-shotcraft 26k, brag 24k, ffmpeg-skill 15k, huashu-art-motion, vox-director, Blender MCP 38k, sculta, hallmark 68k...). Stars measure reach, not quality. Gates worth having: motion/blank-run on final MP4, script lint before paying, caption hold, TTS->ASR round trip, cost approval, refuse to ship on red, clean-context reviewer with cannot-verify + fix, typed ffmpeg ops. Our SuperDuperAI Studio (not public yet) has 6 of 8; gaps: cannot-verify reviewer, free-form ffmpeg in video-analyzer. Blender MCP = exec() on unauthenticated localhost socket"
learned_from: "Reading the repos with gh, 08.12.2026; three viral Instagram/Threads lists of 'Claude video skills'"
cover: https://rustman.org/covers/agent-video-skills-gates.webp
---

# Agent video skills: the good ones invest in gates, not generators

## Definition

A video skill is a set of instructions and scripts that turns a coding agent into a video maker:
a topic or a product goes in, an MP4 comes out. In late 2026 three viral lists named seventeen of
them, with 0.6k to 97k GitHub stars. I read the code of fifteen, plus sculta, a 3D tool the lists
did not name; HyperFrames and rea-video I had read before, since our own tools run on them. Four of
the sixteen are not video skills at all: hallmark is web design, claude-drawing makes stills, Blender
MCP and sculta are 3D. They stay in because the lists sold them as video tools.

## Rule

Judge a video skill by what can **fail** its film, not by what draws it. The generators are the
same few models and the same HTML or Remotion renderers everywhere; the difference is whether a
script reads the finished file and refuses to ship it.

The checks worth having, each seen in at least one repo, set against our own SuperDuperAI Studio
(a Rust CLI, a Mac app and an MCP server over one project folder; not public yet):

| Check | What it measures | Seen in | In our Studio |
|---|---|---|---|
| Motion gate on the final MP4 | share of frames that move, blank runs of 0.3 s or more | huashu-art-motion `film_gate.py`, huashu-motion `om qa` | `studio motion`: dead frames, end hold, cuts on the beat |
| Storyboard or script lint before money is spent | no abstract objects, no text-led first or last shot; OpenMontage scores "slideshow risk" | huashu-art-motion, OpenMontage | `studio script`: hook, pace, end and language judged before any voice is paid |
| Reading-time hold | every caption stays at least letters/15 + 1.5 s | lemo-opuscar `readcheck.mjs` | `studio lint`: caption reading speed plus safe zones read by Apple Vision |
| TTS round trip | the voice-over transcribed back and compared | lemo-opuscar `asr_check.py` | `studio check`: reads the voice back, flags cuts inside words, `--fix` moves them |
| Cost gate | a price before generation, a word to spend it | vox-director, OpenMontage | `studio approve`: a paid take waits for a human; `studio takes` lists the spend |
| Refuse to ship on red | delivery blocked while a check fails | huashu-art-motion `deliver.py` | `studio gate`, `studio publish` (refused while a gate is red), `studio waive` with a reason |
| Clean-context reviewer | a fresh agent sees only the artifacts, may answer "cannot verify", every serious finding carries a fix | video-shotcraft, OpenMontage, anything2explainer | `studio critic`: headless Claude answers a checklist, code accepts; no "cannot verify" answer yet |
| Typed tool contract | ffmpeg as named operations with a refusal list | ffmpeg-skill | every edit is a typed, undoable command; raw ffmpeg in Life2Film's video-analyzer still takes free-form arguments |

Six of the eight checks already run in Studio, built for our own films. The two gaps are a reviewer
that may say "cannot verify" and a free-form ffmpeg door in the Life2Film engine.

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
- **Stars measure reach.** sculta, a single author's rewrite, had 13.5k stars six days after its
  first commit; OpenMontage reached 86k in eight months with 382 open issues and no measured picture
  check. Read the tests, not the badge.
- **Borrowed thresholds are uncalibrated.** A motion floor tuned on painted art films will fail a
  calm product demo. Run any gate on two of your own films before trusting its number.

## Numbers

- HyperFrames 97k, OpenMontage 86k, hallmark 68k, Blender MCP 38k, lemo-opuscar 27k,
  video-shotcraft 26k, brag 24k, ffmpeg-skill 15k, sculta 13.5k stars on 08.12.2026.
- vox-director's own price table: about $0.08 a keyframe, $0.13 an animated shot, $0.015 narration,
  $0.11 music. My arithmetic, not theirs: about $3 for a 60-second film before re-rolls.
- OpenMontage: $2 default budget, $1.33 for a 60-second short on Kling.
- ffmpeg-skill's own benchmark: 71/72 tasks with the skill against 66/72 with plain ffmpeg, one run.

## Safety note

The most-starred 3D bridge, Blender MCP, runs agent-written Python with `exec()` inside Blender and
listens on localhost with no authentication, so any local process can drive it. Its safe mode is an
allowlist its own docstring says is not a sandbox. A local MCP bridge that executes code should
demand a token. sculta takes the other road: a closed modelling language with four tools and file
access only under an allowed directory. Our Studio's MCP is the same kind: typed commands only,
each one in an undo history, bound to 127.0.0.1, and a request from a non-local web page refused.
It has no token either, so any local process can still drive it.

## Learned from

Read with `gh` and shallow clones, nothing executed, 08.12.2026.

- Engines by shot type: [[code-driven-explainer-video-stack]].
- Why every file should answer "how was I made" (Studio's `recipe` and `again`): [[agent-video-lineage-by-file]].
- The critic pass and the cut as a script, learned on our Chicago films: [[creative-video-agent-cut]], [[creative-video-with-claude]].
- Loudness and sound by ear and by number: [[creative-video-sound]]; delivery formats: [[creative-video-shipping]].
- A research-grade script-to-video agent with the same stages: [[weviscut-script-to-video-agent]].
- What paid video models cost in practice: [How the top AI films prompt Seedance: 4,446 open prompts, read](https://superduperai.co/blog/higgsfield-seedance-prompts-2026).
- The skills I use: [[creative-skills]]; taste skills such as hallmark: [[agent-toolkit-landscape]].

<!-- AI-TODO: when SuperDuperAI Studio goes public, link its repo/page in the table above and drop "not public yet". -->
