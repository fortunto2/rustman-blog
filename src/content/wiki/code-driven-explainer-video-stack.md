---
type: concept
title: "Code-driven explainer video in 2026: which engine for which shot"
description: "HTML (HyperFrames) for text and motion, D2 for diagrams that build step by step, Manim for formulas, Blender for 3D, a game engine for big simulations; plus the two rules that make agent-written video reliable: audio first, and geometric checks instead of a vision critic."
created: 2026-12-07
tags: [video, explainer, agents, d2, manim, hyperframes, diagrams, tools]
publish: true
index_line: "Explainer video by shot type: HTML/HyperFrames text+motion, D2 step diagrams to MP4 (<1 s, no browser; pin layout with opacity-0 edges or boxes jump), Manim for formula morphs, Blender 3D, game engine for big sims. Agents: audio first (real phrase durations, then visuals); VLM critics miss overlaps (95 vs 64 on spatial correctness), check bounding boxes in code"
cover: https://rustman.org/covers/code-driven-explainer-video-stack.webp
---

# Code-driven explainer video in 2026: which engine for which shot

## Definition

An explainer video built from code: every scene is a program that renders frames, so an agent can write it, a test can check it, and a change is a diff. The question is no longer "which engine" but "which engine for this shot", and how well an agent writes it.

## Rule

Pick the engine by shot type, and keep one time contract (seconds from scene start) so the pieces join with FFmpeg and no manual edit:

| Shot | Engine | Why |
|---|---|---|
| Text, titles, UI, charts | HTML + GSAP rendered by HyperFrames ([[agent-native-format-choice]]) | Agents write HTML best; frames are deterministic |
| An architecture or flow that builds step by step | D2 (`d2 --animate-interval=1200 x.d2 x.mp4`) | One text file to MP4 without a browser |
| Formulas that morph, "3Blue1Brown grammar" | Manim Community + manim-voiceover | Only Manim transforms one expression into another |
| Product or object in 3D | Blender with its Python API | Real materials and light |
| Thousands of moving agents | A game engine (Godot, Unity) | Live iteration Blender does not give |

Two rules for agent-written scenes:

1. **Audio first.** Script, then speech, then the real duration of each phrase, then visuals timed to it. Every mature pipeline converges on this; manim-voiceover does it by construction.
2. **Check geometry in code, not with a vision model.** On TheoremExplainAgent, a vision judge gave Claude 4.6 Sonnet 95.42 for aesthetics and a symbolic metric gave 63.84 for spatial correctness: the critic does not see overlaps or objects leaving the frame. Compare bounding boxes before rendering. HyperFrames already measures boxes in `check`, but files text leaving the canvas as `info` and misses a 0.15 s overlap at its default 9 samples; with `--at-transitions` and a gate that fails on any layout finding, both planted defects were caught.

## Exceptions

- Studios with budgets (Kurzgesagt, Fireship, PolyMatter) are not code-first: After Effects by hand. Code wins for one engineer, math channels and repeatable series.
- D2 animation is alpha and the tool is pre-1.0 with announced renames: pin the version.
- Each D2 step re-runs the layout, so boxes jump. Declare every connection once in the base with `style.opacity: 0` and let steps only switch opacity to 1. Checked on a 5-node, 4-step diagram: positions stay fixed across all steps.
- Motion Canvas has had no stable release since December 2024; do not start a pipeline on it.
- Rust has no mature Manim. Compute in Rust, render in Python or HTML.

## Numbers

- Manim 0.22.1 with Typst 0.15.1 (no LaTeX): a formula morph renders a 3 s 480p test in about 1.5 s.
- D2 v0.10.1 on an M-series Mac: a 5-node, 4-step diagram to a 1430x850 h264 MP4 of 6 s in 0.56-0.87 s.
- LLM-made Manim films without a tuned generator: 19 of 117 finished in Code2Video, 53 of 239 in TheoremExplainAgent; with a fine-tuned 4B generator 107/117 and 239/239 (ManimCode, arXiv:2611.08294).

## Learned from

A research brief on code-driven explainer tools (Dec 2026), checked by installing D2 and rendering a harness diagram. Related: [[agent-native-format-choice]], [[rive-for-video-motion]], [[creative-video-reverse-and-html]].

Which open-source video skills check their own output, and how: [[agent-video-skills-gates]].
