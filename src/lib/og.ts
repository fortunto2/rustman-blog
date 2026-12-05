import { existsSync } from 'fs';
import { join } from 'path';
import { SITE } from './config';

/**
 * The page's cover, drawn by scripts/wiki_covers.py (SuperDuperAI Studio, `studio still`) into
 * public/covers/<slug>.{webp,jpg}: the webp at the top of the article, the jpg as og:image
 * (LinkedIn does not read webp). Undefined when the file is absent, so the layout falls back to
 * the satori card (scripts/og-images.ts), then the avatar.
 */
export function cover(section: 'wiki' | 'projects', slug: string): { src: string; og: string } | undefined {
  if (existsSync(join(process.cwd(), 'public', 'covers', `${slug}.webp`)))
    return { src: `/covers/${slug}.webp`, og: `https://${SITE.domain}/covers/${slug}.jpg` };
  // no Studio cover yet: scripts/og-images.ts drew the same frame with text only
  if (existsSync(join(process.cwd(), 'public', 'og', section, `${slug}.png`)))
    return { src: `/og/${section}/${slug}.png`, og: `https://${SITE.domain}/og/${section}/${slug}.png` };
  return undefined;
}

