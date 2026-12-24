---
type: project
description: "A free face yoga progress tracker: a daily reminder, a selfie at the same angle, and a before-and-after you can check yourself. iOS and Android."
title: "FaceAlarm — face yoga tracker with daily selfie alarm"
created: 2025-06-01
updated: 2026-12-25
tags: [project, ios, android, facealarm, on-device-ai, health]
project_type: app
publish: true
source_url: "https://superduperai.co/products/face-alarm/"
app_store_id: "6758454962"
app_store_screenshots: [/images/projects/facealarm/facealarm-1.webp, /images/projects/facealarm/facealarm-2.webp, /images/projects/facealarm/facealarm-3.webp, /images/projects/facealarm/facealarm-4.webp, /images/projects/facealarm/facealarm-5.webp, /images/projects/facealarm/facealarm-6.webp]
play_store_url: "https://play.google.com/store/apps/details?id=com.facealarm.app"
index_line: "FaceAlarm (iOS 1.6, Aug 2026; Android): daily selfie reminder and before/after tracker for face yoga, born from wife's business; face check on the device; on the iPhone the alarm CAN be dismissed without a selfie, on Android it can only be snoozed (5 min) until a photo"
cover: https://rustman.org/covers/project-facealarm.webp
---

# FaceAlarm

A daily reminder to take one selfie, so that after a month of face yoga, gua sha or skincare you can see whether anything changed.

## The Problem

Wife runs a face massage coaching business. Her clients needed a daily reminder tool with progress tracking. No good app existed — all face yoga apps were either video courses (no tracking) or generic timers (no face focus). Built one.

## How It Works

1. **Set alarm** — daily reminder at your preferred time
2. **Take a selfie** — the reminder opens the camera, a guide keeps the angle the same and shows whether your face is in the frame. On the iPhone you can still snooze or dismiss it: iOS lets no app hold an alarm until you act. On Android you can snooze it for five minutes, and a photo is what stops it
3. **Track progress** — see your transformation over days, weeks, months
4. **Compare** — two dates side by side

## Features

- **Daily selfie alarm** — consistent tracking without willpower
- **Face guide** — shows whether your face is in the frame; the check runs on the device, photos are never uploaded
- **Progress** — calendar gallery, side-by-side comparison, and streaks on the iPhone
- **Guides** — a 62-question skin type test, SPF, lymphatic drainage, photo tips
- **Privacy** — photos stay on the device, no account; the iPhone app sends usage events (such as a launch) to our own analytics

## Stack

- **iOS:** Swift + SwiftUI, iOS 17 and later; version 1.6 since August 2026
- **Android:** Kotlin + Jetpack Compose
- **Face detection:** on the device, no API cost
- **Money:** free, with optional purchases through StoreKit 2 on iOS

## Links

- [Page, privacy and support](https://superduperai.co/products/face-alarm/)
- [App Store](https://apps.apple.com/app/facealarm-face-yoga-tracker/id6758454962)
- [Google Play](https://play.google.com/store/apps/details?id=com.facealarm.app)

## Lessons

- Products from life = real pain, not hypothetical
- iOS + Android dual launch doubles reach for utility apps
- On-device AI removes cost barrier for AI features in freemium
- [[apple-on-device-ai]] — what Apple's own frameworks do on the device
- [[one-pain-one-feature-launch]] — classic: one pain (wife's business), one feature (alarm), launched
- [[privacy-as-architecture]] — photos on the device, no cloud
- [[portfolio-approach]] — one product in the barbell portfolio
