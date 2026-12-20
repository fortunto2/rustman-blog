---
type: concept
title: "AI music licences for an in-app music catalogue: Suno, ElevenLabs, ACE Music Flash, ACE-Step"
description: "Which generated-music sources may fill a library of tracks that an app's users put under their own videos, read from each vendor's terms on 2026-12-14."
created: 2026-12-14
tags: [music, licence, suno, elevenlabs, ace-step, catalogue]
publish: true
learned_from:
  - "https://suno.com/terms (revision 2026-08-10, effective 2026-09-03)"
  - "https://elevenlabs.io/music-terms (2026-10-09), Exhibit A"
  - "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE"
  - "https://github.com/ACE-Music/ACE-Step-1.5 (MIT)"
index_line: "Generated music for an in-app catalogue (2026-12-14): ElevenLabs bans a Music Library on every self-serve plan (Pro and below also individual use only); Suno Pro/Premier assigns rights for downloaded tracks, no library ban, no training on outputs; ACE Music v1 Flash weights: commercial OK under $500k revenue, outputs ours; ACE-Step 1.5 MIT. The rule: look for the words 'music library' and 'individual use' before a price"
cover: https://rustman.org/covers/ai-music-licences-for-app-catalogues.webp
---

# AI music licences for an in-app music catalogue

**The rule:** a catalogue of tracks that your users pick for their own videos is, legally, a *music library*
handed to third parties. Several vendors allow "commercial use" yet forbid exactly that. Before comparing
price or quality, search the vendor's terms for **"music library"**, **"individual use"** and **"train"**.
Part of [[music-ai]]; the first case was the Life2Film catalogue (see [[ace-music-v1]]).

| Source | Catalogue for app users | Conditions that bite |
|---|---|---|
| **ElevenLabs Music** | **No** on any self-serve plan | Exhibit A: "Music Library Creation and Distribution: Prohibited" for Free to Business, only Enterprise by contract. Free to Pro are "for individual use only"; a company needs Scale (under 10 people). Media rights exclude film, TV, radio below Enterprise Music. |
| **Suno** (Pro $8/mo yearly, Premier) | Yes, as read | Suno assigns its rights in your output to you on Pro/Premier. Commercial use only for tracks *downloaded* within the plan's monthly allowance, perpetual after cancelling. Forbidden: training any other model on outputs, competing with Suno as a music generator, stripping its watermark/metadata, ripping. Copyright may not vest at all, so a copied track cannot be defended. Premier adds only the Studio editor. |
| **ACE Music v1 Flash** (open weights, 2026-12-12) | Yes | Community License: commercial use permitted while the company's gross revenue is under USD 500k a year; outputs are not claimed by the licensor; attribution ("ACE Music" linked to acemusic.ai) only where the product uses or ships the *model*, not for its audio files; no training other models on outputs; a music-generation service needs a separate licence. |
| **ACE-Step 1.5** | Yes | MIT on weights and code. |
| **Own generator** (e.g. a MIDI score on own instruments) | Yes | Ours outright. |

**Startup grants and sound effects (read 2026-12-18):** an ElevenLabs Startup Grant is the Scale plan, so the
Music Library ban applies to grant credits too. Sound effects have the same shape of ban (Creative Terms,
Exhibit 4: no effects library, no isolated audio files); both are fine baked into your own films.
Measuring whether generated tracks sound generated: [[neural-music-tells]].

**Apply:** a feature that generates music on the user's request inside a product whose main purpose is
something else (a video editor) is allowed under the Flash licence (4.3a) but is a "Hosted Service" with
its safeguard duties; a pre-made catalogue avoids that and only ships outputs.
