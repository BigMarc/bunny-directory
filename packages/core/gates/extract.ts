// dist HTML → PageRecord. A small tag tokenizer over HTML we generate ourselves; no dependency.
import { gzipSync } from 'node:zlib';
import { wordCount } from '@directory/data/copy/index.ts';
import type { Alternate } from '../seo/hreflang.ts';

export type ImageRecord = { src: string | null; alt: string | null; width: string | null; height: string | null };

export type PageRecord = {
  path: string; // dist-relative, e.g. creators/anna-anna/index.html
  url: string; // the URL this file is served at — what the canonical must equal
  title: string | null;
  description: string | null;
  canonical: string | null;
  robots: string | null;
  indexable: boolean;
  alternates: Alternate[];
  jsonld: unknown[]; // every node from every ld+json script, @graph flattened
  images: ImageRecord[];
  links: string[]; // every <a href>
  bodyText: string; // <main> text, minus nav/script/style/template/noscript/[data-nocopy]
  wordCount: number;
  handles: string[]; // @tokens anywhere in the document, deduped
  htmlGzipBytes: number;
  isCreatorPage: boolean; // synthetic previews omit their ProfilePage node
  template: string | null; // <main data-template>: the template that rendered the page (gate 13)
  count: number | null; // <main data-count>: the indexable-creator count the template gated on
  pageNumber: number | null; // <main data-page>: pagination page number, 2+ must be noindex
  parents: string[]; // <main data-parents>: URL paths of the parent hubs (combo pages)
};

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SKIP = new Set(['nav', 'template', 'noscript']);
const RAW = new Set(['script', 'style']);
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

export function pathToUrl(path: string, siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, '');
  if (path === 'index.html') return `${base}/`;
  if (path.endsWith('/index.html')) return `${base}/${path.slice(0, -'index.html'.length)}`;
  return `${base}/${path}`;
}

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') return String.fromCodePoint(e[1]?.toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function parseAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (let m = re.exec(raw); m; m = re.exec(raw)) attrs[m[1]!.toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return attrs;
}

function parseJsonLd(content: string): unknown[] {
  try {
    const parsed = JSON.parse(content) as { '@graph'?: unknown[] };
    return Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
  } catch {
    return [];
  }
}

export function extractPage(html: string, path: string, siteUrl: string): PageRecord {
  const rec: PageRecord = {
    path, url: pathToUrl(path, siteUrl), title: null, description: null, canonical: null, robots: null, indexable: true,
    alternates: [], jsonld: [], images: [], links: [], bodyText: '', wordCount: 0, handles: [], htmlGzipBytes: gzipSync(html).length, isCreatorPage: false,
    template: null, count: null, pageNumber: null, parents: [],
  };
  const stack: { tag: string; skip: boolean }[] = [];
  const text: string[] = [];
  let title = '';
  let inTitle = false;
  let inMain = 0;
  let skipDepth = 0;
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    if (m[1] !== undefined) {
      const tag = m[1].toLowerCase();
      if (tag === 'title') inTitle = false;
      let i = stack.length - 1;
      while (i >= 0 && stack[i]!.tag !== tag) i--;
      if (i < 0) continue; // stray closing tag
      for (let j = stack.length - 1; j >= i; j--) {
        if (stack[j]!.skip) skipDepth--;
        if (stack[j]!.tag === 'main') inMain--;
      }
      stack.length = i;
    } else if (m[2] !== undefined) {
      const tag = m[2].toLowerCase();
      const attrs = parseAttrs(m[3]!);
      if (tag === 'title') inTitle = true;
      else if (tag === 'meta' && attrs.name === 'description') rec.description = attrs.content ?? '';
      else if (tag === 'meta' && attrs.name === 'robots') rec.robots = attrs.content ?? '';
      else if (tag === 'link' && attrs.rel === 'canonical') rec.canonical = attrs.href ?? '';
      else if (tag === 'link' && attrs.rel === 'alternate' && attrs.hreflang) rec.alternates.push({ hreflang: attrs.hreflang, href: attrs.href ?? '' });
      else if (tag === 'img') rec.images.push({ src: attrs.src ?? null, alt: attrs.alt ?? null, width: attrs.width ?? null, height: attrs.height ?? null });
      else if (tag === 'a' && attrs.href !== undefined) rec.links.push(attrs.href);
      else if (tag === 'main') {
        rec.template = attrs['data-template'] ?? null;
        rec.count = attrs['data-count'] === undefined ? null : Number(attrs['data-count']);
        rec.pageNumber = attrs['data-page'] === undefined ? null : Number(attrs['data-page']);
        rec.parents = (attrs['data-parents'] ?? '').split(/\s+/).filter((x) => x !== '');
      }
      if (RAW.has(tag)) {
        const end = html.toLowerCase().indexOf(`</${tag}`, re.lastIndex);
        const stop = end === -1 ? html.length : end;
        if (tag === 'script' && attrs.type === 'application/ld+json') rec.jsonld.push(...parseJsonLd(html.slice(re.lastIndex, stop)));
        re.lastIndex = stop;
        continue;
      }
      if (VOID.has(tag) || m[3]!.trimEnd().endsWith('/')) continue;
      const skip = SKIP.has(tag) || 'data-nocopy' in attrs;
      stack.push({ tag, skip });
      if (skip) skipDepth++;
      if (tag === 'main') inMain++;
    } else if (inTitle) title += m[4];
    else if (inMain > 0 && skipDepth === 0) text.push(m[4]!);
  }
  rec.title = inTitle || title ? decode(title).replace(/\s+/g, ' ').trim() : null;
  rec.indexable = !rec.robots?.includes('noindex');
  rec.bodyText = decode(text.join(' ')).replace(/\s+/g, ' ').trim();
  rec.wordCount = wordCount(rec.bodyText);
  const visible = decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi, ' ').replace(/<[^>]*>/g, ' '));
  rec.handles = [...new Set([...visible.matchAll(/@([a-z0-9_]+(?:\.[a-z0-9_]+)*)/gi)].map((h) => h[1]!))];
  rec.isCreatorPage = rec.template === 'creator' || rec.jsonld.some((n) => (n as { '@type'?: unknown })['@type'] === 'ProfilePage');
  return rec;
}
