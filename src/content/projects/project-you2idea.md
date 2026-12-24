---
type: project
title: "You2Idea — AI startup idea search from YouTube"
description: "Search 800+ YouTube videos from about 50 startup channels. AI extracts ideas, generates PRDs, maps topic clusters. Terminal-style hacker UI."
created: 2026-03-01
updated: 2026-12-24
tags: [project, open-source, ai, youtube, search, astro, startup-ideas]
project_type: product
publish: true
source_url: "https://you2idea.com"
github: fortunto2/you2idea
index_line: "You2Idea: AI startup idea search from 800+ YouTube videos, terminal hacker UI, semantic + fulltext"
cover: https://rustman.org/covers/project-you2idea.webp
---

# You2Idea

AI-powered startup idea extraction from YouTube. Search 800+ indexed videos from about 50 curated channels (Y Combinator, Greg Isenberg, My First Million, Alex Hormozi).

**Live:** [you2idea.com](https://you2idea.com)

## Features

- **Semantic search** across video transcripts -- find ideas by concept, not just keywords
- **Weekly curated digests** with top ideas + supporting video evidence
- **PRD generator** -- from idea to product spec with tech stack recommendations
- **Topic graph** -- visual map of connections between videos and concepts
- **Video chapters** with timestamp links -- jump to the exact moment
- **Free daily digest** via Substack
- **Suggest your favorite channel** for indexing
- **Daily automated refresh** -- a loop on a home box indexes new videos from every channel

## Terminal UI

Hacker aesthetic: green-on-black CRT terminal, JetBrains Mono, scanline effects, command-line metaphors (`/search`, `@channel`, `$` prompts). No rounded corners, no gradients -- pure terminal.

## Tech Stack

**Frontend:** Astro 5 (SSG + SSR), Tailwind CSS 4, Orama (client-side full-text search), Graphology (graph visualization), HuggingFace Transformers (browser-side embeddings).

**Backend:** Python export scripts, a daily shell loop on a home box, solograph's source store (SQLite FTS5, `search.db`), yt-dlp (transcript extraction).

**Infra:** Cloudflare Pages + Workers + R2 (subtitles, data files).

## Data Pipeline

Video data is pre-exported from solograph's source store (`search.db`, SQLite, read-only) as JSON files:
- `src/data/videos.json` -- channels, recent videos, tags, stats (about 20 KB)
- `public/data/all-videos.json` -- every video with chapters for search (about 1 MB, lazy-loaded)

```bash
make export   # Export fresh data from search.db
make update   # Export -> build -> deploy (one command)
```

## Automated daily refresh

The catalogue refreshes itself once a day on Pearl, my home box. It never runs on a VPS, because
YouTube rate-limits datacenter addresses. The loop is a plain shell script, no workflow engine and
no model tokens:

```
index new videos (solograph index-youtube, yt-dlp)
  -> export data -> export vectors -> fetch transcripts
  -> upload to R2 -> pnpm build -> wrangler pages deploy
```

A run with no new videos stops after the index stage. A weekly check fails when the data is more
than 30 days old.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # Production build
make deploy     # Deploy to Cloudflare Pages
```

## Links

- [you2idea.com](https://you2idea.com) -- live site
- [GitHub](https://github.com/fortunto2/you2idea)
- [[enterprise-rag-challenge]] -- hybrid search (fulltext + semantic) same pattern as ERC winners
- [[tool-calling-four-layers]] -- structured extraction pipeline from video transcripts
- [[schema-guided-reasoning]] -- typed schemas for idea extraction and PRD generation
- [[context-engineering]] -- curated channel list = context engineering for idea quality
- [[solo-methodology]] -- built and shipped as solo founder with AI agents
