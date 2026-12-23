---
type: guide
title: "Prompting Seedance 2.5 (and what changed from 2.0)"
description: "How to write prompts and API calls for ByteDance Seedance 2.5: asset bindings by number, timestamped beats, sound and dialogue syntax, locked tasks (ratio adaptive), draft-then-final. Official guide plus our measured product rules; 2.0 differences."
created: 2026-12-05
updated: 2026-12-24
tags: [seedance, video, prompts, ai-video, bytedance, superduperai]
publish: true
feed: false
learned_from: "BytePlus ModelArk Seedance 2.5 prompt guide and model page, read 05.12.2026; our runs on Seedance 2.5 via OpenRouter (solo-factory ad-video references/seedance.md, 2026-11); rebuilding the prompt book in superduperai-studio (library/prompts/video-models.json)"
index_line: "Guide: Seedance 2.5 prompting. Bind every reference by number in words (Image 1 is X), timestamps 0-3s… with no gaps (2.0 ignores them, use Shot N), positive phrasing (negatives only for subtitles/BGM), dialogue as Name (how): {words}, no-music synonyms at both ends; first frame/edit/extend lock the aspect (ratio adaptive), edit duration -1, MOV for edit/extend; 480p draft then final by id. Length scales with clip length (40-90 words at 5 s, 150-280 at 30 s); 2.0 stays 60-100. Product rules (measured): light only behind it, small arcs, crop to the output aspect first."
cover: https://rustman.org/covers/seedance-2-5-prompting.webp
---

# Prompting Seedance 2.5

Seedance 2.6 was announced on 16 December 2026, with API access to follow; this page is about 2.5,
and we have not run 2.6.

Seedance 2.5 reads a prompt like a shooting script, not a tag list. Most of what we knew was
written for 2.0, and three of its rules are now wrong for 2.5: the 60-100 word cap, "timestamps
do nothing", and "say avoid X". The BytePlus guide is the primary source; where it says nothing
about products, our own measured runs fill in.

## The prompt, in order

1. **Assets**: bind every reference by its upload number, in words. "Image 1 is the baker.
   Image 2 is her shop. The baker speaks with the voice of Audio 1." A name written inside the
   picture is not a binding; unbound references swap characters. Upload in the order they first
   appear. For one part only: "Refer to Image 3 for light only".
2. **Summary**: one sentence covering subject, place, event, style and camera.
3. **Beats**: integer seconds, `0-3s: …`, `3-7s: …`, from 0 to the clip length with no gap.
   Too little in a range and the model improvises; too much and it cuts or drops a beat. Don't
   time fast repeated actions.
4. **Throughout**: what stays the same (camera height, light, palette, sound bed).
5. **Sound and dialogue**: `Name (how): {words}`, with delivery and accent before the line.
   Repeating the line's words elsewhere, or tagging single words with emotion, produces subtitles.
   For no music, list the synonyms (music, BGM, score, instrumental, melody, synth pad) at the
   start and repeat them at the end; a single "no BGM" leaks.
6. **Close**: "No subtitles." Otherwise use positive phrasing: negatives work reliably only for
   subtitles and sound.

Length scales with the clip: about 40-90 words for 5 s, 60-130 for 10 s, 90-170 for 15 s and
150-280 for 30 s (reported bands; the official 30 s examples run past 400).

## API calls that otherwise fail or drift

- A first frame, an edit or an extension **locks the output's aspect** to the input: send
  `ratio: "adaptive"`. An edit also keeps the input's length: `duration: -1`. Both frames must
  share an aspect, or the last one is stretched.
- Edit and extend need a **task word** in the prompt ("edit, replace, remove, change … to";
  "extend, continue"), or the task is misread (`TaskTypeMismatch`). Set
  `omni_reference_task_type` explicitly.
- Edit and extend look best with `output_format: "mov"`. An edit input runs 4-30 s and works
  best under 20 s. Write the change as A to B, with a time range for a partial edit.
- **Draft first** (2.5 only, not Flash): `draft: true` at 480p, then render the take you keep at
  1080p or 4k by its draft id. Resend nothing else: the same values still error. Each step is
  billed separately, and a draft id lasts 14 days.
- Reference limits: 30 images, 10 videos and 10 audio clips on 2.5 (Flash: 10/5/5), with
  audio and video totalling 30 s at most and 5-10 s reference clips working best. Resellers cap
  lower: OpenRouter takes 3 images.

## Measured with a product in frame (ours, 2.5)

- Light moves only behind the product. A sweep across it turned the logo white and smeared the
  wordmark.
- A few degrees of arc hold. A full orbit makes the model invent the unseen side.
- Crop the source to the output aspect first: outpainting 16:9 to 9:16 invents parts.
- For macro, say what fills the frame ("the tip fills 80 percent of the frame"); otherwise shot
  size drifts to a medium close-up.

## Seedance 2.0, where it differs

60-100 words, one camera move and one subject motion per clip. Timestamps are ignored, so write
`Shot 1:`, `Shot 2:`. Only six output aspects. Multi-view references of one subject confuse it.
Write "camera locked", not "static". On the same prompt 2.5 looks different; to keep the 2.0
look, extend a 2.0 clip with 2.5.

## Checking a prompt before paying

Lint it mechanically:
- is every reference number bound?
- do the beats start at 0, run without gaps and end at the clip length?
- dialogue in braces?
- is there a task word for edit or extend?
- at most a handful of avoid items, and no quoted text outside dialogue?

In superduperai-studio, `media-route prompt '<shot>'` does this.

What the API takes as fields versus words, across Seedance, Higgsfield, Kling and Veo: [[seedance-parameters]].

## Read next

- [How the top AI films prompt Seedance: 4,446 open prompts, read](https://superduperai.co/blog/higgsfield-seedance-prompts-2026): what 4,446 open prompts behind the most watched AI films do with Seedance (superduperai.co).
- [Seedance AI: From 1.0 to 2.6, Prompts and Pricing (2026)](https://superduperai.co/blog/seedance-ai): the model from 1.0 to 2.5, prompts and pricing (superduperai.co).
