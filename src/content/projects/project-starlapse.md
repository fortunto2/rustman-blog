---
type: project
description: "Long-exposure astrophotography for iPhone and Android: manual camera that holds, frame stacking from 10s to an hour, star alignment, night time-lapse, and a meteor detector with a pre-roll buffer."
title: "Starlapse — long-exposure astrophotography for iPhone"
created: 2026-08-13
updated: 2026-12-24
tags: [project, ios, swift, astrophotography, metal, starlapse]
project_type: app
source_url: "https://apps.apple.com/app/id6801191027"
app_store_id: "6801191027"
index_line: "Starlapse: astro camera, live on the App Store (1.2.8, free, Pro $4.99 once) and Google Play; locked manual control, stacking, star alignment, night time-lapse, meteor detector (no confirmed real catch); built in one night of Perseids"
publish: true
cover: https://rustman.org/covers/project-starlapse.webp
---

# Starlapse

Built on 2026-08-13, the night the Perseids peaked, because no camera app would hold an
exposure setting and none would say where to point.

## Status (2026-12-24)

- **iPhone:** [on the App Store](https://apps.apple.com/app/id6801191027) since 2026-08-27, version 1.2.8 (2026-12-17). Free; Starlapse Pro is a $4.99 one-time purchase for sky events with aim guidance.
- **Android:** [on Google Play](https://play.google.com/store/apps/details?id=co.superduperai.starlapse), a separate Kotlin app whose parity with iOS is still partial.
- **Still unproven:** I have no confirmed case of the meteor detector catching a real meteor on a phone.

## The three hardware facts it is built around

Each contradicts something people bring from DSLR astrophotography:

1. **Aperture is not adjustable.** iPhone lenses have fixed apertures. "Opening up" means
   picking a faster lens (main ≈ f/1.78 vs ultra-wide f/2.2), nothing more.
2. **A single frame caps at ~1 second.** `activeFormat.maxExposureDuration`. Night mode's
   30 s is private API. Everything longer is **stacked** — which is better than a long
   exposure, because noise falls as √N and the same frames can be developed as pinpoint
   stars or star trails afterwards.
3. **Capture cannot run in the background.** iOS force-stops `AVCaptureSession`. The honest
   substitute is `isIdleTimerDisabled` plus a dimmed screen.

The UI states all three rather than hiding them: a "10 minute exposure" is shown as
"600 × 1.00s".

## What is worth stealing from it

**The domain is platform-free.** `SkyKit` (where things are in the sky) and `StackKit` (star
detection, frame registration) import no UI or camera framework: only
Foundation, simd and the shared Rust core. Their tests run in seconds on
a Mac with no simulator. A CLI, `starlapse-sky tonight --lat … --lon …`, drives the same code
— CLI-first testing that actually earns its keep.

**Tests anchored to external facts, not to their own output.** Polaris altitude equals
latitude; the synodic month falls out of the periodic terms; the Moon is new on the day of
the 2026-08-12 solar eclipse. When a test failed, the maths was right and the test's own
constants were wrong — three of four raw timestamps pointed at a different day than their
comment claimed. Now: no magic timestamps, only `utc(y, m, d, h)`.

**Alignment proven arithmetically.** Star registration recovers a known rotation of a
synthetic field to 0.05°. A misaligned stack only looks slightly soft.

**Where to aim is not where the radiant is.** Meteors streak *away* from the radiant, so the
longest trails are 40° off to the side. The app computes that, keeps clear of the Moon, and
picks a height a tripod can hold. That is the part that earns the app.

## Lessons that generalise

- [[swift6-callback-isolation]] — the crash that survived two rounds of fixes aimed at the
  wrong subsystem. Pull the crash report before theorising.
- **A long recording must survive dying halfway.** The time-lapse writer saves the movie in
  fragments, so a crash or a flat battery keeps what was already recorded.
- **A comment that promises what the code does not do is worse than no comment.** The ring
  buffer's doc said "the event lands in the middle of the clip"; it was sized to the pre-roll
  only, so the post-roll evicted the history and one frame survived.
- **Never derive a state's purpose from a combination of other fields.** `isFraming` meant
  "no segment count"; then watching arrived, which also has no segment count, and the stop
  button silently did nothing. Twice from the same root, so purpose is stored now.
- **Screenshots without faking.** The Simulator has no camera, so a synthesised sky is fed
  through the real pipeline. No comet in the shots: a screenshot promising one promises a
  buyer something they will not get.
