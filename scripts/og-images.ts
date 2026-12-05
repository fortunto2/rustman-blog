/**
 * The fallback cover: drawn on the fly with satori for a page that has no Studio cover yet
 * (scripts/wiki_covers.py, `studio still`). Same house style and frame as the Studio cover
 * (1600x900, lime on near-black, a slide: the short title and the site), text only: the motif
 * and the headline number are what the Studio cover adds, and the reason it exists. A page keeps
 * a picture when the renderer is missing or fails; `make covers` replaces this card with the real one.
 *
 * Writes public/og/<section>/<slug>.png (gitignored) only for pages without public/covers/<slug>.webp,
 * redrawn when what it shows changed (hash in public/og/manifest.json). Run by `pnpm collect`.
 * Font: JetBrains Mono (SIL OFL 1.1), vendored in scripts/fonts/.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'fs';
import { createHash } from 'crypto';
import { join } from 'path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const BLOG = join(import.meta.dirname, '..');
const CONTENT = join(BLOG, 'src', 'content');
const OUT = join(BLOG, 'public', 'og');
const COVERS = join(BLOG, 'public', 'covers');
const FONTS = [
  { name: 'JetBrains Mono', data: readFileSync(join(import.meta.dirname, 'fonts/JetBrainsMono-Regular.ttf')), weight: 400 as const },
  { name: 'JetBrains Mono', data: readFileSync(join(import.meta.dirname, 'fonts/JetBrainsMono-Bold.ttf')), weight: 700 as const },
];

function field(head: string, key: string): string {
  const v = head.match(new RegExp(`^${key}:\\s*(.*)$`, 'm'))?.[1]?.trim() ?? '';
  return v.replace(/^["']|["']$/g, '').replace(/\\"/g, '"');
}

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node =>
  ({ type, props: { style, children } });

// Studio DESIGN.md tokens, as in library/templates/still/cover.html
const C = { ground: '#121113', ink: '#E2E2E3', muted: '#929193', dim: '#646365', lime: '#BDEE63' };

/** The slide's title, as scripts/wiki_covers.py picks it: the page's H1, else its title, cut at the first ":" or "—". */
function shortTitle(raw: string, title: string): string {
  const h1 = raw.replace(/^---\n[\s\S]*?\n---\n/, '').match(/^# (.+)$/m)?.[1];
  for (const t of [h1, title].filter(Boolean) as string[]) {
    const piece = t.replace(/\*\*/g, '').split(/ — |: | \(|, and /)[0].trim();
    if (piece.length <= 42) return piece;
  }
  return title;
}

function card(title: string): Node {
  const size = title.length > 30 ? 96 : 120;
  return el('div', {
    width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    padding: '84px 96px 0', background: C.ground, color: C.ink, fontFamily: 'JetBrains Mono',
  }, [
    el('div', { display: 'flex', fontSize: 26, fontWeight: 700 }, [
      el('span', { color: C.lime, marginRight: 12 }, '>_'),
      el('span', {}, 'rustman.org'),
    ]),
    el('div', { display: 'flex', width: 1100, fontSize: size, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }, clip(title, 60)),
    el('div', { display: 'flex', height: 8, background: C.lime, marginLeft: -96, marginRight: -96 }, ''),
  ]);
}

async function main() {
  const manifestPath = join(OUT, 'manifest.json');
  const manifest: Record<string, string> = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf-8')) : {};
  let drawn = 0;
  let kept = 0;
  const fallback = new Set<string>();
  for (const section of ['wiki', 'projects']) {
    const dir = join(CONTENT, section);
    if (!existsSync(dir)) continue;
    mkdirSync(join(OUT, section), { recursive: true });
    for (const file of readdirSync(dir).filter(f => f.endsWith('.md'))) {
      const src = join(dir, file);
      const dest = join(OUT, section, file.replace(/\.md$/, '.png'));
      const raw = readFileSync(src, 'utf-8');
      const head = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
      const title = field(head, 'title') || file.replace(/\.md$/, '');
      const key = `${section}/${file}`;
      if (existsSync(join(COVERS, file.replace(/\.md$/, '.webp')))) {
        fallback.delete(key);
        continue; // the Studio cover is there: no card
      }
      fallback.add(key);
      const short = shortTitle(raw, title);
      const hash = createHash('sha256').update(`v3|${short}`).digest('hex').slice(0, 16);
      if (existsSync(dest) && manifest[key] === hash) {
        kept++;
        continue;
      }
      manifest[key] = hash;
      const svg = await satori(card(short) as never, { width: 1600, height: 900, fonts: FONTS });
      writeFileSync(dest, new Resvg(svg).render().asPng());
      drawn++;
    }
  }
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 1));
  console.log(`Fallback cards: ${drawn} drawn, ${kept} unchanged`);
  if (fallback.size) {
    // loud, not fatal: the page has a picture, just not the meaningful one
    console.warn(`\n⚠ ${fallback.size} page(s) on the fallback card, no Studio cover yet (make covers):\n  ${[...fallback].join('\n  ')}\n`);
  }
}

await main();
