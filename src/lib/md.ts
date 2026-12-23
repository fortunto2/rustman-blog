import { createMarkdown, withSlash, type Markdown } from 'superduper-site-kit/markdown';
import { existsSync } from 'fs';
import { join } from 'path';

// ```youtube blocks: one video per line, "<url or id> | caption". A shorts URL (or "short" after the
// id) renders 9:16. youtube-nocookie and lazy loading: no player, no cookies until scrolled to.
function renderYouTube(content: string, md: Markdown): string {
  const esc = md.escapeHtml;
  return content.split('\n').map(line => line.trim()).filter(Boolean).map(line => {
    const [ref, caption = ''] = line.split('|').map(s => s.trim());
    const id = ref.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/)?.[1]
      ?? ref.match(/^([\w-]{11})(?:\s|$)/)?.[1];
    if (!id) return '';
    const vertical = /\/shorts\/|\sshort$/.test(ref);
    const ratio = vertical ? 'aspect-ratio: 9 / 16; max-width: 360px;' : 'aspect-ratio: 16 / 9;';
    return `<figure class="yt-embed not-prose" style="margin: 1.5rem 0;">
<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(caption || 'Video')}" style="${ratio} width: 100%; border: 0; border-radius: var(--radius-lg);" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
${caption ? `<figcaption style="font-size: var(--text-sm); color: var(--color-fg-muted); margin-top: 0.5rem;">${esc(caption)}</figcaption>` : ''}
</figure>`;
  }).join('\n') + '\n';
}

export { withSlash };

// ```ab blocks: one line per take, "A: url | label". Rendered as a player that keeps one playhead
// across takes, so a switch compares the same moment — the only A/B that tells you anything.
function renderAB(content: string, md: Markdown): string {
  const takes = content.split('\n')
    .map(line => line.match(/^\s*([^:\s]+)\s*:\s*(\S+)\s*(?:\|\s*(.+))?$/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map(([, key, src, label]) => ({ key, src, label: (label ?? '').trim() }));
  const esc = md.escapeHtml;
  const buttons = takes.map((t, i) =>
    `<button type="button" class="ab-take" data-i="${i}" aria-pressed="${i === 0}"><b>${esc(t.key)}</b> ${esc(t.label)}</button>`).join('');
  const audios = takes.map(t => `<audio preload="metadata" src="${esc(t.src)}"></audio>`).join('');
  return `<div class="ab-player not-prose" data-ab>
<div class="ab-takes">${buttons}</div>
<div class="ab-transport"><button type="button" class="ab-play" aria-label="Play">▶</button><input class="ab-seek" type="range" min="0" max="1000" value="0" aria-label="Position"><span class="ab-time">0:00</span></div>
${audios}</div>\n`;
}

/**
 * The kit's markdown (code fences in the kit's code frame, headings with ids, the trailing slash),
 * plus this site's own fences: Mermaid diagrams (drawn client-side), YouTube embeds, A/B players.
 * A path on the author's machine (~/…, /Users/…) is not a page: the text stays, the link goes.
 */
const md = createMarkdown({
  fences: {
    mermaid: (body) => `<pre class="mermaid">${body}</pre>\n`,
    youtube: (body, _meta, _env, m) => renderYouTube(body, m),
    ab: (body, _meta, _env, m) => renderAB(body, m),
  },
  link: (href) => (/^(~\/|\/Users\/|file:)/.test(href) ? null : href),
});

/** The date a list shows and sorts by: the event's day when the page is about one, else when it was written. */
export const listDate = (fm: Frontmatter): string => fm.event_date || fm.created || fm.date || '';
/** When the page's content last changed: `updated` where the wiki records it, else when it was written. */
export const modifiedDate = (fm: Frontmatter): string => fm.updated || fm.created || fm.date || '';

export interface Frontmatter {
  title?: string;
  description?: string;
  created?: string;
  updated?: string;
  date?: string;
  event_date?: string;
  tags?: string[];
  type?: string;
  publish?: boolean;
  feed?: boolean;              // listed on the homepage and in the feed (was publish_as: post)
  audience?: 'creative';       // listed on /creative/ for artists (was publish_as: creative)
  kind?: 'guide' | 'recipe' | 'note' | 'release';
  tools?: string[];
  source_path?: string;
  source_url?: string | string[];
  github?: string | string[];
  demo_url?: string;
  video_url?: string;
  devpost_url?: string;
  cover?: string;
  status?: string;
  expires?: string;            // YYYY-MM-DD: after it the page shows an 'outdated' banner
  superseded_by?: string;      // wiki slug of the page that replaced this one
}

export interface Post {
  slug: string;
  frontmatter: Frontmatter;
  content: string;
  html: string;
  hasH1: boolean;
}

export function parseFrontmatter(raw: string): { frontmatter: Frontmatter; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { frontmatter: {}, content: raw };

  const fm: Record<string, unknown> = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val: unknown = line.slice(idx + 1).trim();

    // Strip quotes
    if (typeof val === 'string' && val.startsWith('"') && val.endsWith('"')) {
      val = val.slice(1, -1);
    }

    // Parse arrays: [tag1, tag2]
    if (typeof val === 'string' && val.startsWith('[') && val.endsWith(']')) {
      val = val.slice(1, -1).split(',').map(s => s.trim().replace(/^['"]|['"]$/g, ''));
    }

    // Parse booleans
    if (val === 'true') val = true;
    if (val === 'false') val = false;

    fm[key] = val;
  }

  return { frontmatter: fm as Frontmatter, content: match[2] };
}

// A wikilink names a page, not a section: collect-content sends `type: project` to /projects/,
// so look up where it actually landed. A page that is not published has no URL: the link
// becomes its text, instead of a /wiki/ guess that 404s (a held draft linked from a live post).
const LINK_SECTIONS = ['wiki', 'projects'];

function sectionOf(slug: string): string | undefined {
  const dir = join(process.cwd(), 'src', 'content');
  return LINK_SECTIONS.find(s => existsSync(join(dir, s, `${slug}.md`)));
}

// In a table the pipe is escaped, [[slug\|label]]: the backslash is not part of the slug.
export const WIKILINK = /\[\[([^\]|\\]+)(?:\\?\|([^\]]+))?\]\]/g;

// Code is literal: `[[agent.menu]]` in a TOML sample is an array of tables, not a link.
// Applies fn to the text outside fenced blocks and inline code spans only.
export function mapOutsideCode(content: string, fn: (text: string) => string): string {
  let fence: string | null = null;
  return content.split('\n').map(line => {
    const m = line.match(/^\s*(```|~~~)/);
    if (m) {
      if (!fence) fence = m[1];
      else if (m[1] === fence) fence = null;
      return line;
    }
    if (fence) return line;
    return line.split(/(`[^`]*`)/).map((part, i) => (i % 2 ? part : fn(part))).join('');
  }).join('\n');
}

export function processWikilinks(content: string): string {
  return mapOutsideCode(content, text => text.replace(WIKILINK, (_, slug, label) => {
    const display = label || slug;
    const s = slug.toLowerCase().replace(/\s+/g, '-');
    const section = sectionOf(s);
    if (section) return `[${display}](/${section}/${s}/)`;
    return label || slug.replace(/-/g, ' ');  // no URL yet: words, not a slug
  }));
}

export function renderMarkdown(raw: string): Post & { slug: string } {
  const { frontmatter, content } = parseFrontmatter(raw);
  const processed = processWikilinks(content);
  const html = md.render(processed);
  const hasH1 = /^\s*#\s+/.test(content.trim());

  return {
    slug: '',
    frontmatter,
    content: processed,
    html,
    hasH1,
  };
}
