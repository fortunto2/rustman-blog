---
name: rustman.org
version: alpha
extends: superduper-site-kit/design/DESIGN.md   # semantic colours, scales, motion, rules
colors:
  accent: "#2563eb"          # blue: links and the next action, light
  accent-dark: "#00ff41"     # terminal green, dark
  surface-dark: "#0a0a0a"
  glow: "#00ff4120"          # dark only: link and card glow, prompt `>_`
rounded: none                # square corners: cards, inputs, search
---

## Overview

A build-in-public notebook: mono headings, square cards, a terminal at night. Structure, colour
names and the do's and don'ts are the shared base in `superduper-site-kit/design/`; this file only
names the brand. Values: `src/styles/global.css`.

## Colors

Write `text-fg-muted`, `border-line`, `text-accent`, `bg-surface-raised`; never a hex and never a
`dark:` colour. The glow (`--color-glow`) is the one dark-only effect and lives in global.css.

## Guard

`pnpm build` runs `scripts/design-gate.mjs` (the kit's /landing-gen gate) first and stops on an
arbitrary value, an off-scale step, a `dark:` colour, an old token name, a tracker or a font CDN.
Fonts are self-hosted (`src/styles/fonts.css`, `public/fonts/`).
