---
type: concept
title: "Design references for agent-built UI: which galleries are worth a bookmark"
description: "A popular list of 17 AI-design resources, checked one by one: which galleries and component libraries help an agent build a landing page, an iOS screen or a launch post, and which are ads or trivia."
created: 2026-12-02
tags: [design, ui, landing-pages, ios, inspiration, components, mcp, tools]
publish: true
source_url: "Telegram repost, 'resources for designing with AI' (17 links)"
index_line: "17-link 'AI design resources' list checked 02.12.2026: keep mobbin (600k app screens), 60fps.design (iOS motion, MCP $29/mo), beui.dev (MIT animated React/RN components via shadcn CLI, 2k stars), posts.design (5k brand posts), iconly (2.6k app icons); skip modulify/motionin (one vendor's ads), landddding.com dead"
cover: https://rustman.org/covers/design-inspiration-sources.webp
---

# Design references for agent-built UI

A list of "17 resources for designing with AI" circulates in Telegram channels. I opened
every link on 2 December 2026. The useful part is smaller than the list: five sites change
what an agent produces, the rest are generic inspiration feeds, ads, or trivia.

## Definition

A design reference is a page you hand to the agent (a URL, a screenshot, a component) so it
copies a proven pattern instead of averaging every landing page it has seen. It is the
input half of [[design-md-spec|DESIGN.md]]: references show what good looks like, the
spec pins the tokens the agent must use.

## Rule

Pick the reference by what is being built, give the agent two or three concrete examples,
and keep the tokens in DESIGN.md.

| Building | Reference | What it is | Cost |
|---|---|---|---|
| iOS / Android screen | [mobbin.com](https://mobbin.com) | 600k+ searchable screenshots of real apps, whole flows (onboarding, paywall, settings) | free tier, paid for full flows |
| iOS motion, microinteractions | [60fps.design](https://60fps.design) | interactions from top iOS apps, frame by frame; has an **MCP server** that puts the library into Claude, Cursor, Codex | browse free, MCP $29/mo per seat |
| Web animation in code | [beui.dev](https://beui.dev) | animated components for React, Next.js and React Native (Framer Motion, Tailwind, Reanimated), installed with the shadcn CLI | MIT, open source (`starc007/ui-components`, ~2k stars); Pro tier exists |
| Launch / hiring / OG images | [posts.design](https://posts.design) | 5,000+ real social posts from 1,210+ brands, plus X headers and OG images | free + pro |
| App icon | [iconly.design](https://iconly.design) | 2,600+ app, game and web icons, filter by category, style, colour | free |

The last two pair with `/solo:apple-app-icon` and the launch posts in `/solo:content-gen`;
mobbin and beui with `/solo:landing-gen` and SwiftUI work
(`/solo:swiftui-design-system` if a design system is being built).

## Exceptions

- **Inspiration feeds, fine but not specific:** [recent.design](https://recent.design)
  (curated sites), [on.design](https://on.design) (community-ranked gallery, not a
  community you join), [footer.design](https://footer.design) (footers only; useful the one
  day you need a footer).
- **One vendor, three links:** [modulify.ai](https://modulify.ai), its
  [templates](https://modulify.ai/templates) and [motionin.design](https://motionin.design)
  come from the same company. Modulify is a prompt-to-site builder, a competitor to building
  in Claude Code rather than a tool for it. Motionin is not "a site from one prompt" as the
  list says: it sells physics-based web sections as prompts to paste into a model, $10+/mo or
  $99 lifetime.
- **Asset shops, situational:** [backgrounds.supply](https://backgrounds.supply)
  (backgrounds, gradients), [logotouse.com](https://logotouse.com) (placeholder premium
  logos for mockups), [wonderlist.design](https://wonderlist.design) (127 paid Figma site
  templates; Figma is not in our loop).
- **Trivia:** [fontinlogo.com](https://fontinlogo.com) names the font of famous logos.
- **Off topic:** [paperanimation.ai](https://paperanimation.ai) is a paid creator tool that
  turns an image into a paper-cut animation clip; a video effect, not UI design.
- **Dead:** landddding.com did not answer on 2.12.2026.

## Numbers

Checked 2026-12-02 by fetching each page: 16 of 17 respond. Counts are the sites' own
claims (mobbin 600k screens, posts.design 5,000 posts / 1,210 brands, iconly 2,600 icons,
wonderlist 127 templates). beui license and stars from the GitHub API.

## Learned from

A reposted Russian list, "Подборка полезных ресурсов для тех, кто занимается дизайном с
помощью ИИ", pasted into a session on 2.12.2026. Related: [[design-md-spec]],
[[tools-and-infrastructure]].
