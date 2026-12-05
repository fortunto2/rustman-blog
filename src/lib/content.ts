import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import elsewhere from '../data/elsewhere.json';
import { parseFrontmatter, listDate, type Frontmatter } from './md';

export type Section = 'wiki' | 'projects' | 'stacks' | 'skills';

export interface ContentEntry {
  slug: string;
  frontmatter: Frontmatter;
  raw: string;
}

const CONTENT_DIR = join(process.cwd(), 'src', 'content');

export function getCollection(section: Section): ContentEntry[] {
  const dir = join(CONTENT_DIR, section);
  try {
    return readdirSync(dir)
      .filter(f => f.endsWith('.md'))
      .map(file => {
        const raw = readFileSync(join(dir, file), 'utf-8');
        const { frontmatter } = parseFrontmatter(raw);
        return { slug: file.replace('.md', ''), frontmatter, raw };
      })
      .sort((a, b) => listDate(b.frontmatter).localeCompare(listDate(a.frontmatter)));
  } catch {
    return [];
  }
}

export function getAllContent(): (ContentEntry & { section: Section })[] {
  const wiki = getCollection('wiki').map(e => ({ ...e, section: 'wiki' as Section }));
  const projects = getCollection('projects').map(e => ({ ...e, section: 'projects' as Section }));
  return [...wiki, ...projects].sort((a, b) =>
    listDate(b.frontmatter).localeCompare(listDate(a.frontmatter)));
}

/** Pages with `feed: true`: the write-ups that go on the homepage. A view of the wiki, not a section. */
export function getFeed(): ContentEntry[] {
  return getCollection('wiki').filter(e => e.frontmatter.feed === true);
}

/** Pages written for artists (`audience: creative`), listed on /creative/. */
export function getCreative(): ContentEntry[] {
  return getCollection('wiki').filter(e => e.frontmatter.audience === 'creative');
}

/**
 * Pages whose home is another site (wiki/_sites.json), as list entries that link out: they sit in
 * the wiki list and on tag pages next to ours, marked with their site, like a link post.
 */
export type AwayEntry = ContentEntry & { section: Section; href: string; site: string };
export function getElsewhere(): AwayEntry[] {
  return elsewhere.map(c => ({
    slug: c.url,
    raw: '',
    section: 'wiki' as Section,
    href: c.url,
    site: c.site,
    frontmatter: { title: c.title, description: c.description, created: c.date, tags: c.tags ?? [] } as Frontmatter,
  }));
}

export function getAllTags(): Map<string, (ContentEntry & { section: Section })[]> {
  const stacks = getCollection('stacks').map(e => ({ ...e, section: 'stacks' as Section }));
  const skills = getCollection('skills').map(e => ({ ...e, section: 'skills' as Section }));
  const all = [...getAllContent(), ...getElsewhere(), ...stacks, ...skills];
  const tags = new Map<string, (ContentEntry & { section: Section })[]>();
  for (const entry of all) {
    const t = entry.frontmatter.tags;
    if (!t || typeof t === 'string') continue;
    for (const tag of t) {
      if (!tags.has(tag)) tags.set(tag, []);
      tags.get(tag)!.push(entry);
    }
  }
  return tags;
}

/**
 * Tags that earn a page. 329 of 487 tags were on one page each, so most /tags/x pages listed a
 * single item, the one the reader came from. Below the threshold a tag stays on the page as
 * plain text and gets no URL.
 */
export const TAG_MIN = 3;
let tagPages: Map<string, (ContentEntry & { section: Section })[]> | undefined;
export function getTagPages() {
  tagPages ??= new Map([...getAllTags()].filter(([, entries]) => entries.length >= TAG_MIN));
  return tagPages;
}
