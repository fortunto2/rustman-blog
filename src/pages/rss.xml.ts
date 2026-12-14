/**
 * /rss.xml: the latest 30 pages across sections (XML from superduper-site-kit/rss). The Mailroom
 * newsletter "rustman: new articles" reads it and mails each new one.
 */
import type { APIRoute } from 'astro';
import { rssResponse } from 'superduper-site-kit/rss';
import { SITE } from '../lib/config';
import { getAllContent } from '../lib/content';

export const GET: APIRoute = () =>
  rssResponse({
    title: SITE.title,
    site: `https://${SITE.domain}`,
    self: '/rss.xml',
    description: SITE.description,
    lang: SITE.lang,
    limit: 30,
    items: getAllContent().map((e) => ({
      title: e.frontmatter.title || e.slug,
      link: `/${e.section}/${e.slug}/`,
      date: e.frontmatter.created || e.frontmatter.date || '2026-01-01',
      description: e.frontmatter.description || '',
      category: e.section,
    })),
  });
