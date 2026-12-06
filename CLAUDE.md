# CLAUDE.md — rustman-blog

Personal build-in-public blog at **rustman.org**. Astro 5 static site deployed to Cloudflare Pages.

## Stack

- **Framework:** Astro 5 (static output)
- **Styling:** Tailwind CSS 4 + @tailwindcss/typography on the shared theme `superduper-site-kit/design/theme.css`;
  any UI work follows `node_modules/superduper-site-kit/design/AGENTS.md` (read `DESIGN.md`, reuse kit pieces,
  tokens only, a Claude Design canvas before a visible change). `pnpm build` and `.solo-verify` (the Stop
  gate, every turn) run the design gate.
  design-canvas: https://claude.ai/artifact/KCNvboqDfd8cqVaUAo7tmW (this site's pages in Claude Design; a new page is an artboard there first)
- **Markdown:** markdown-it + highlight.js (github/github-dark themes) + [[wikilinks]]
- **Search:** Pagefind (client-side, indexed at build)
- **Deploy:** Cloudflare Pages (free tier)
- **Domain:** rustman.org

## Content Pipeline

Content lives in `../wiki/` (solopreneur KB). Blog pulls only `publish: true` pages.

```
../wiki/*.md         → collect-content.ts → src/content/{wiki,projects}/
../1-methodology/stacks/*.yaml → collect-stacks.ts → src/content/stacks/
                                                    → Astro build → dist/
```

**Stacks pipeline:** collect-stacks.ts parses YAML frontmatter (name, platform, language, framework), generates tags, wraps as markdown with yaml code block. `libraries.yaml` is special — rendered as tables by category instead of raw YAML.

## Routes

```
/                    → homepage: avatar + project cards + Writing (feed: true) + recent
/wiki/               → every article: Topics, Writing, Concepts, Summaries + Pagefind search
/wiki/{slug}         → any article (concept, write-up, creative guide); /posts/x and /creative/x 301 here
/creative/           → view: wiki pages with audience: creative, + /creative/rss.xml
/projects/           → build-in-public projects
/projects/{slug}     → project page
/stacks/             → stack templates grid + libraries section
/stacks/{slug}       → stack page (yaml code block with copy button)
/stacks/libraries    → curated libraries as tables by category
/about               → full manifesto, background table, social links, avatar
/rss.xml             → RSS feed (wiki + projects)
/llms.txt            → AI content map (wiki + projects + stacks)
/sitemap-index.xml   → auto-generated
/robots.txt          → crawl rules
/agents.txt          → agent policy in words (same text at /.well-known/ai.txt)
/.well-known/        → mcp/server-card.json, agent-card.json, ard.json (= ai-catalog.json),
                       api-catalog (RFC 9727), agent-skills/index.json — all from src/lib/agent-discovery.ts
                       except the MCP card. No oauth-protected-resource: nothing is protected.
                       ARD lists only agentic resources (MCP, agent card, one entry per skill); pages, RSS,
                       sitemap stay out, their types fail ARD parsers. Check: connect.arliwork.com/api/check?url=rustman.org
/404                 → custom 404
```

## Commands

```bash
# From solopreneur root (preferred):
make blog-publish    # collect + build + commit + push + deploy (ONE COMMAND)
make blog-build      # collect + build (local only)
make blog-dev        # collect + dev server :4321

# From blog/ dir:
pnpm collect         # pull publish:true from ../wiki/ + stacks
pnpm build           # Astro build + Pagefind
pnpm deploy          # build + wrangler pages deploy
pnpm links           # check broken wikilinks
```

## Frontmatter for publishing

Wiki pages need `publish: true` in frontmatter to appear on blog:

```yaml
---
type: concept
title: "Page title"
description: "One sentence for SEO and RSS"
created: 2026-04-07
tags: [tag1, tag2]
publish: true              # required
type: project              # optional: routes to /projects/ instead of /wiki/
feed: true                 # optional: dated write-up, listed on the homepage (does not change the URL)
audience: creative         # optional: listed on /creative/ (does not change the URL)
source_url: "https://..."  # optional: attribution link
source_path: "1-method/..."# optional: path to raw source
event_date: 2026-10-23     # optional: the event's first day; lists sort by it, "written <created>" beside it
github: fortunto2/repo     # optional: link chip under the date, rendered only if the repo is public
demo_url: "https://..."    # optional chips: live demo, video, Devpost (components/PostLinks.astro)
video_url: "https://youtu.be/..."
devpost_url: "https://devpost.com/software/..."
---
```

Project pages also emit schema.org `SoftwareApplication` JSON-LD (`src/lib/software-ld.ts`), and
`/projects/` an `ItemList` of them. An `Offer` comes only from a source: `app_store_id` (price from the
App Store listing at build), `crate`/`npm`/`pypi` (price 0, version from the registry), a public `github`
repo for `project_type: tool|library`, or by hand with `price` + `price_currency` + `offer_url` (only a
price the page itself states). No source → no Offer. `app_category` overrides the schema.org category.

Content routing (one rule, so a page never moves):
- `type: project` → `/projects/{slug}`
- Everything else → `/wiki/{slug}`
- `feed` and `audience` decide where a page is listed, never its URL. `publish_as` is retired
  (2026-11-01) and `pnpm collect` fails on it.

## Key files

```
blog/
  src/
    lib/config.ts              # Site config (domain, nav, social links)
    lib/md.ts                  # Markdown pipeline (wikilinks, frontmatter, hljs)
    lib/content.ts             # Content loading by section
    layouts/BaseLayout.astro   # Header, footer, meta, OG, JSON-LD, copy button
    pages/
      index.astro              # Homepage: avatar + project cards + recent feed
      wiki/index.astro         # Wiki: Topics + Concepts + Summaries + search
      wiki/[slug].astro        # Wiki page with sources block
      projects/index.astro     # Projects listing
      projects/[slug].astro    # Project page
      stacks/index.astro       # Stacks grid + libraries section
      stacks/[slug].astro      # Stack page with yaml code block
      about.astro              # Manifesto + background + connect
      404.astro                # Custom 404
      rss.xml.ts               # RSS (wiki + projects)
      llms.txt.ts              # AI content map (wiki + projects + stacks)
    styles/global.css          # Tailwind + typography + hljs themes (light/dark)
    content/                   # Generated by pnpm collect — don't edit manually
  scripts/
    collect-content.ts         # Wiki → content sections
    collect-stacks.ts          # YAML stacks → markdown (libraries as tables)
    check-links.ts             # Broken wikilink checker
  public/
    avatar.jpg                 # GitHub avatar (460x460)
    favicon.svg
    robots.txt
```

## Social links

Configured in `config.ts`: GitHub, LinkedIn, Telegram, YouTube, Instagram. Footer shows GitHub, LinkedIn, Telegram, RSS, llms.txt.

## Don't

- Don't edit `src/content/` manually — generated by `pnpm collect`
- Don't commit private content (CRM, visa, personal tagged pages)
- Don't add SSR — static is simpler, free, faster
- Don't forget `description:` in wiki frontmatter — needed for RSS and SEO
- Don't add Twitter/X link — no active account
