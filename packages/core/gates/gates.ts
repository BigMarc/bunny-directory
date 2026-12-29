// docs/05-qa-gates.md §A — every per-locale gate. Pure: PageRecords + snapshot + dist inventory in, violations out.
import { normalise, type ForbiddenPattern } from '@directory/data/copy/foreign.ts';
import { sha256 } from '@directory/data/hash.ts';
import { findBannedPattern, fold, isCreatorIndexable, isRenderable, THRESHOLDS } from '@directory/data/index-gates.ts';
import { jaccard, shingles } from '@directory/data/similarity.ts';
import { LOCALES, type Creator, type Locale } from '@directory/data/types.ts';
import { checkSymmetry } from '../seo/hreflang.ts';
import { validateJsonLd } from '../seo/jsonld/index.ts';
import type { PageRecord } from './extract.ts';

export type Violation = { gate: number; page?: string; message: string };

export type GateContext = {
  locale: Locale;
  siteName: string;
  pages: PageRecord[];
  snapshot: Creator[];
  suppression: Set<string>; // sha256(platform:handle)
  assets: { cssGzipBytes: number; jsGzipBytes: number };
  siteUrl: string; // the locale root, e.g. https://host/hu — root-relative hrefs resolve against its origin
  served: Set<string>; // every URL dist/ serves: page URLs (index.html folded) and asset files
  sitemapUrls: string[]; // every <loc> in every sitemap child, in file order
  requiredPages: string[]; // dist-relative directories that must exist (gate 20), e.g. 'adatvedelem/'
  forbidden: ForbiddenPattern[]; // gate 23: other locales' copy-deck fragments (data/copy/foreign.ts) + this locale's own patterns from site.config.ts
  open?: boolean; // false = the whole site is closed to search engines (default until launch)
  noindex?: string[]; // directories that stay noindex even when the site is open
};

// CLAUDE.md performance budget
export const BUDGETS = { htmlGzip: 45 * 1024, cssGzip: 14 * 1024, jsGzip: 12 * 1024 } as const;
const PLATFORMS: Creator['platform'][] = ['onlyfans', 'fansly', 'other'];
const v = (gate: number, page: string | undefined, message: string): Violation => ({ gate, page, message });
const indexable = (ctx: GateContext): PageRecord[] => ctx.pages.filter((p) => p.indexable);

export function gate1(ctx: GateContext): Violation[] {
  const out: Violation[] = [];
  for (const p of ctx.pages) {
    const fields: [string, string | null][] = [['title', p.title], ['description', p.description], ['path', p.path], ['body', p.bodyText]];
    for (const [field, value] of fields) {
      const hit = value === null ? null : findBannedPattern(value, ctx.locale);
      if (hit) out.push(v(1, p.path, `${p.path} ${field} contains banned pattern "${hit}"`));
    }
  }
  for (const c of ctx.snapshot) {
    const fields: [string, string[]][] = [['name', [c.name]], ['handle', [c.handle]], ['slug', [c.slug]], ['bio', c.bio ? [c.bio] : []], ['tags', c.tags]];
    for (const [field, values] of fields) {
      const hit = values.map((x) => findBannedPattern(x, ctx.locale)).find((h) => h !== null);
      if (hit) out.push(v(1, undefined, `creator ${c.id} ${field} contains banned pattern "${hit}"`));
    }
  }
  return out;
}

const verified = (c: Creator): boolean => c.verified_adult === true && c.verification_source.trim() !== '';
const slugOf = (path: string): string => path.split('/').filter((s) => s !== '' && s !== 'index.html').at(-1) ?? '';

export function gate2(ctx: GateContext): Violation[] {
  const out = ctx.snapshot.filter((c) => !verified(c)).map((c) => v(2, undefined, `creator ${c.id} lacks verified_adult + verification_source`));
  const slugs = new Set(ctx.snapshot.filter(isRenderable).map((c) => c.slug));
  const shown = new Set(ctx.snapshot.filter(isRenderable).map((c) => c.handle));
  const hidden = new Set(ctx.snapshot.filter((c) => !shown.has(c.handle)).map((c) => c.handle));
  for (const p of ctx.pages) {
    if (p.isCreatorPage && !slugs.has(slugOf(p.path))) out.push(v(2, p.path, `${p.path} renders a creator page for a slug with no verified, consenting record`));
    for (const h of p.handles) if (hidden.has(h)) out.push(v(2, p.path, `${p.path} shows @${h}, who has not agreed to be listed`));
  }
  return out;
}

export function gate3(ctx: GateContext): Violation[] {
  const out: Violation[] = [];
  for (const c of ctx.snapshot) if (ctx.suppression.has(sha256(`${c.platform}:${c.handle}`))) out.push(v(3, undefined, `creator ${c.id} is on the suppression list`));
  for (const p of ctx.pages) {
    for (const h of p.handles) {
      if (PLATFORMS.some((pl) => ctx.suppression.has(sha256(`${pl}:${h}`)))) out.push(v(3, p.path, `${p.path} renders suppressed handle @${h}`));
    }
  }
  return out;
}

function duplicates(ctx: GateContext, gate: number, field: 'title' | 'description', label: (value: string) => string): Violation[] {
  const groups = new Map<string, string[]>();
  for (const p of indexable(ctx)) {
    const value = p[field];
    if (value !== null) groups.set(value, [...(groups.get(value) ?? []), p.path]);
  }
  return [...groups].filter(([, paths]) => paths.length > 1).map(([value, paths]) => v(gate, paths[0], `${label(value)} shared by ${paths.join(', ')}`));
}

export function gate4(ctx: GateContext): Violation[] {
  const missing = indexable(ctx).filter((p) => p.title === null).map((p) => v(4, p.path, `${p.path} has no <title>`));
  return [...missing, ...duplicates(ctx, 4, 'title', (t) => `title "${t}"`)];
}

export function gate5(ctx: GateContext): Violation[] {
  return duplicates(ctx, 5, 'description', () => 'description');
}

export function gate6(ctx: GateContext): Violation[] {
  return indexable(ctx).flatMap((p) => {
    if (p.description === null) return [v(6, p.path, `${p.path} has no meta description`)];
    const n = p.description.length;
    return n < 120 || n > 160 ? [v(6, p.path, `${p.path} description is ${n} chars (need 120–160)`)] : [];
  });
}

export function gate7(ctx: GateContext): Violation[] {
  return ctx.pages.flatMap((p) => {
    if (p.canonical === null) return [v(7, p.path, `${p.path} has no canonical`)];
    if (!/^https?:\/\//.test(p.canonical)) return [v(7, p.path, `${p.path} canonical "${p.canonical}" is not absolute`)];
    if (p.canonical !== p.url) return [v(7, p.path, `${p.path} canonical "${p.canonical}" is not self-referencing (${p.url})`)];
    return [];
  });
}

/** Cross-locale: pass the pages of EVERY locale build together. */
export function gate8(pages: PageRecord[]): Violation[] {
  return checkSymmetry(pages.map((p) => ({ url: p.url, indexable: p.indexable, alternates: p.alternates }))).map((m) => v(8, m.split(' ')[0], m));
}

export function gate9(ctx: GateContext): Violation[] {
  // ponytail: O(n²) over creator pages; add MinHash/LSH if a locale passes ~10k creators.
  const pages = indexable(ctx).filter((p) => p.isCreatorPage).map((p) => ({ path: p.path, set: shingles(p.bodyText) }));
  const out: Violation[] = [];
  for (let i = 0; i < pages.length; i++) {
    for (let j = i + 1; j < pages.length; j++) {
      const sim = jaccard(pages[i]!.set, pages[j]!.set);
      if (sim > 0.8) out.push(v(9, pages[i]!.path, `${pages[i]!.path} and ${pages[j]!.path} are ${(sim * 100).toFixed(1)}% similar (5-gram, max 80%)`));
    }
  }
  return out;
}

export function gate10(ctx: GateContext): Violation[] {
  return indexable(ctx).filter((p) => p.wordCount < 150).map((p) => v(10, p.path, `${p.path} has ${p.wordCount} words of body copy (need 150)`));
}

export function gate15(ctx: GateContext): Violation[] {
  return ctx.pages.flatMap((p) => p.jsonld.flatMap((node) => validateJsonLd(node).map((m) => v(15, p.path, `${p.path} JSON-LD: ${m}`))));
}

export function gate16(ctx: GateContext): Violation[] {
  const out: Violation[] = [];
  for (const p of ctx.pages) {
    const seen = new Map<string, string | null>();
    for (const img of p.images) {
      if (img.alt === null) out.push(v(16, p.path, `${p.path} img ${img.src} has no alt attribute`));
      else if (img.alt !== '') {
        const prior = seen.get(img.alt);
        if (prior !== undefined && prior !== img.src) out.push(v(16, p.path, `${p.path} img ${img.src} repeats alt text "${img.alt}"`));
        else seen.set(img.alt, img.src);
      }
      if (img.width === null || img.height === null) out.push(v(16, p.path, `${p.path} img ${img.src} lacks width/height`));
    }
  }
  return out;
}

export function gate17(ctx: GateContext): Violation[] {
  const out = ctx.pages.filter((p) => p.htmlGzipBytes > BUDGETS.htmlGzip).map((p) => v(17, p.path, `${p.path} is ${p.htmlGzipBytes} bytes gzipped (budget ${BUDGETS.htmlGzip})`));
  if (ctx.assets.cssGzipBytes > BUDGETS.cssGzip) out.push(v(17, undefined, `CSS is ${ctx.assets.cssGzipBytes} bytes gzipped (budget ${BUDGETS.cssGzip})`));
  if (ctx.assets.jsGzipBytes > BUDGETS.jsGzip) out.push(v(17, undefined, `JS is ${ctx.assets.jsGzipBytes} bytes gzipped (budget ${BUDGETS.jsGzip})`));
  return out;
}

// ---------------------------------------------------------------------------
// Link graph over dist/ — gates 11, 12, 18, 19 (docs/05: run on the built site, not on route definitions).
// ---------------------------------------------------------------------------

export type ResolvedLink = { href: string; url: string; path: string; query: boolean };

/** Internal links only, resolved to absolute URLs without fragment/query; external and non-http hrefs are dropped. */
export function internalLinks(page: PageRecord, siteUrl: string): ResolvedLink[] {
  const origin = new URL(siteUrl).origin;
  const out: ResolvedLink[] = [];
  for (const href of page.links) {
    if (href.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(href) && !/^https?:/i.test(href)) continue;
    let u: URL;
    try {
      u = new URL(href, page.url);
    } catch {
      continue;
    }
    if (u.origin !== origin) continue;
    out.push({ href, url: `${u.origin}${u.pathname}`, path: u.pathname, query: u.search !== '' });
  }
  return out;
}

const home = (siteUrl: string): string => `${siteUrl.replace(/\/+$/, '')}/`;

export function gate11(ctx: GateContext): Violation[] {
  const inbound = new Map<string, number>();
  for (const p of ctx.pages) {
    for (const l of new Set(internalLinks(p, ctx.siteUrl).map((l) => l.url))) if (l !== p.url) inbound.set(l, (inbound.get(l) ?? 0) + 1);
  }
  return indexable(ctx).filter((p) => !inbound.has(p.url)).map((p) => v(11, p.path, `${p.path} is an orphan: no internal inbound links`));
}

/** BFS click depth from the locale home over internal links; undefined when unreachable. */
export function clickDepths(pages: PageRecord[], siteUrl: string): Map<string, number> {
  const byUrl = new Map(pages.map((p) => [p.url, p]));
  const depth = new Map<string, number>();
  const start = home(siteUrl);
  if (!byUrl.has(start)) return depth;
  depth.set(start, 0);
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const url = queue[i]!;
    const d = depth.get(url)!;
    for (const l of internalLinks(byUrl.get(url)!, siteUrl)) {
      if (!byUrl.has(l.url) || depth.has(l.url)) continue;
      depth.set(l.url, d + 1);
      queue.push(l.url);
    }
  }
  return depth;
}

export function gate12(ctx: GateContext): Violation[] {
  const depth = clickDepths(ctx.pages, ctx.siteUrl);
  return indexable(ctx).flatMap((p) => {
    const d = depth.get(p.url);
    if (d === undefined) return [v(12, p.path, `${p.path} is unreachable from the locale home`)];
    return d > 3 ? [v(12, p.path, `${p.path} is ${d} clicks from the locale home (max 3)`)] : [];
  });
}

/** docs/00 §C3 + docs/06 §E, re-applied to what the template declared it gated on. */
export function gate13(ctx: GateContext): Violation[] {
  const creators = new Map(ctx.snapshot.map((c) => [c.slug, c]));
  const byPath = new Map(ctx.pages.map((p) => [new URL(p.url).pathname, p]));
  const out: Violation[] = [];
  // Closed site, or a page the config keeps out of search: noindex, whatever the counts say.
  const closed = (p: PageRecord): boolean => ctx.open === false || (ctx.noindex ?? []).some((dir) => p.path === `${dir}/index.html`);
  for (const p of ctx.pages) {
    if (closed(p)) {
      if (p.indexable) out.push(v(13, p.path, `${p.path} is indexable but the site config keeps it out of search`));
      continue;
    }
    if (p.pageNumber !== null && p.pageNumber >= 2 && p.indexable) out.push(v(13, p.path, `${p.path} is pagination page ${p.pageNumber} and must be noindex,follow`));
    let expected: boolean | undefined;
    if (p.isCreatorPage) {
      const c = creators.get(slugOf(p.path));
      if (c) expected = isCreatorIndexable(c);
    } else if (p.count !== null && (p.pageNumber === null || p.pageNumber < 2)) {
      if (p.template === 'city') expected = p.count >= THRESHOLDS.city;
      else if (p.template === 'category') expected = p.count >= THRESHOLDS.category;
      else if (p.template === 'free' || p.template === 'new') expected = p.count >= THRESHOLDS.hub;
      else if (p.template === 'best') expected = p.count >= THRESHOLDS.best;
      else if (p.template === 'country') expected = p.count >= THRESHOLDS.country;
      else if (p.template === 'combo') {
        const parents = p.parents.map((path) => byPath.get(path));
        if (parents.length !== 2 || parents.some((x) => x === undefined)) out.push(v(13, p.path, `${p.path} combo page does not declare two existing parent hubs`));
        expected = p.count >= THRESHOLDS.combo && parents.length === 2 && parents.every((x) => x?.indexable);
      }
    }
    if (expected !== undefined && expected !== p.indexable) {
      out.push(v(13, p.path, `${p.path} is ${p.indexable ? 'indexable' : 'noindex'} but the ${p.template ?? 'creator'} gate says ${expected ? 'index' : 'noindex,follow'}`));
    }
  }
  return out;
}

export function gate14(ctx: GateContext): Violation[] {
  const byUrl = new Map(ctx.pages.map((p) => [p.url, p]));
  const seen = new Map<string, number>();
  const out: Violation[] = [];
  for (const url of ctx.sitemapUrls) {
    seen.set(url, (seen.get(url) ?? 0) + 1);
    const p = byUrl.get(url);
    if (!p) out.push(v(14, undefined, `sitemap lists ${url}, which is not served`));
    else if (!p.indexable) out.push(v(14, p.path, `sitemap lists ${url}, which is noindex`));
  }
  for (const [url, n] of seen) if (n > 1) out.push(v(14, undefined, `sitemap lists ${url} ${n} times`));
  for (const p of indexable(ctx)) if (!seen.has(p.url)) out.push(v(14, p.path, `${p.path} is indexable but in no sitemap`));
  return out;
}

export function gate18(ctx: GateContext): Violation[] {
  return ctx.pages.flatMap((p) =>
    [...new Set(internalLinks(p, ctx.siteUrl).map((l) => l.url))].filter((url) => !ctx.served.has(url)).map((url) => v(18, p.path, `${p.path} links to ${url}, which is not served`)),
  );
}

const FILE = /\.[a-z0-9]+$/i;

/** Canonical form: absolute-path or absolute URL, trailing slash on directories, no index.html, no query, lowercase. */
export function gate19(ctx: GateContext): Violation[] {
  const out: Violation[] = [];
  for (const p of ctx.pages) {
    for (const l of new Set(internalLinks(p, ctx.siteUrl).map((l) => JSON.stringify(l)))) {
      const link = JSON.parse(l) as ResolvedLink;
      const why = link.query
        ? 'carries a query string'
        : link.path.endsWith('/index.html')
          ? 'points at index.html'
          : !link.path.endsWith('/') && !FILE.test(link.path)
            ? 'lacks the trailing slash'
            : link.path !== link.path.toLowerCase()
              ? 'is not lowercase'
              : !link.href.startsWith('/') && !/^https?:\/\//i.test(link.href)
                ? 'is relative'
                : null;
      if (why) out.push(v(19, p.path, `${p.path} link "${link.href}" ${why}`));
    }
  }
  return out;
}

export function gate20(ctx: GateContext): Violation[] {
  const base = home(ctx.siteUrl);
  return ctx.requiredPages.filter((dir) => !ctx.served.has(`${base}${dir}`)).map((dir) => v(20, undefined, `required page ${dir} is missing from dist`));
}

const words = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w !== '');

/** docs/06 §D — a ≥4-char site-name token may appear at most once per title. */
export function gate21(ctx: GateContext): Violation[] {
  const tokens = [...new Set(words(ctx.siteName).filter((w) => w.length >= 4))];
  return indexable(ctx).flatMap((p) => {
    if (p.title === null) return [];
    const title = words(p.title);
    return tokens.filter((t) => title.filter((w) => w === t).length > 1).map((t) => v(21, p.path, `${p.path} title repeats "${t}"`));
  });
}

/**
 * Verify precondition, not a gate. `pnpm verify` imports every locale's site.config.ts into ONE process,
 * but SITE_URL is a per-service variable carrying that locale's base path (docs/04), so a single ambient
 * value cannot describe six locales. When a dist was built for a different root than the config computes,
 * EVERY canonical disagrees with its expected URL and gates 7, 8, 14 and 18 turn into thousands of derived
 * violations that bury the real ones.
 *
 * Totality is what separates the two cases: a handful of disagreeing canonicals are genuine gate 7
 * violations and are left to gate 7, whereas a dist where not one canonical agrees was built elsewhere.
 * Comparing whole URLs rather than origins catches the same-origin, wrong-base-path case, and comparing
 * for equality rather than prefix catches a locale dist checked against the apex root.
 */
export function buildOriginMismatch(pages: PageRecord[], _siteUrl: string): string | null {
  const withCanonical = pages.filter((p) => p.canonical !== null);
  if (withCanonical.length === 0) return null;
  if (withCanonical.some((p) => p.canonical === p.url)) return null; // some agree → not systematic
  const sample = withCanonical[0]!;
  return `dist was built for ${sample.canonical} but verify expects ${sample.url} — every canonical disagrees, so gates 7, 8, 14 and 18 would be meaningless; rebuild with a matching SITE_URL`;
}

/**
 * Parse HREFLANG_PARTNERS ("en:https://host/,de:https://host/de/") into locale → root with a trailing slash.
 * Splits on the FIRST colon so the URL scheme survives. Unknown locales and malformed entries are dropped.
 * The verify CLI uses this to give each locale its own SITE_URL before importing that locale's config —
 * one ambient value cannot describe six locales in a single process.
 */
export function parseHreflangPartners(raw: string | undefined): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const pair of (raw ?? '').split(',')) {
    const i = pair.indexOf(':');
    if (i <= 0) continue;
    const code = pair.slice(0, i).trim();
    const url = pair.slice(i + 1).trim();
    if (url === '' || !(LOCALES as readonly string[]).includes(code)) continue;
    out[code as Locale] = `${url.replace(/\/+$/, '')}/`;
  }
  return out;
}

/** docs/06 §B — the domain is rented; its label may appear only in .env.example. */
export function findHardcodedDomain(files: { path: string; content: string }[], forbidden: string): Violation[] {
  const needle = forbidden.toLowerCase();
  return files.filter((f) => f.content.toLowerCase().includes(needle)).map((f) => v(22, f.path, `${f.path} contains the domain literal "${forbidden}"`));
}

/** prompts/12 acceptance — no other locale's copy-deck strings, and no per-locale forbidden pattern, in a title, description or body. */
export function gate23(ctx: GateContext): Violation[] {
  const out: Violation[] = [];
  for (const p of ctx.pages) {
    const fields: [string, string | null][] = [['title', p.title], ['description', p.description], ['body', p.bodyText]];
    for (const [field, value] of fields) {
      if (value === null) continue;
      const hay = normalise(value); // folded once per field: the deck fragments are the hot path and are matched as text
      const hit = ctx.forbidden.find((f) => ('re' in f ? f.re.test(value) : hay.includes(f.text)));
      if (hit) out.push(v(23, p.path, `${p.path} ${field} matches forbidden pattern (${hit.why})`));
    }
  }
  return out;
}

/** Every per-locale gate. Gate 8 (cross-locale) and gate 22 (repo-wide) are run by the CLI separately. */
export function runGates(ctx: GateContext): Violation[] {
  return [gate1, gate2, gate3, gate4, gate5, gate6, gate7, gate9, gate10, gate11, gate12, gate13, gate14, gate15, gate16, gate17, gate18, gate19, gate20, gate21, gate23].flatMap((g) => g(ctx));
}
