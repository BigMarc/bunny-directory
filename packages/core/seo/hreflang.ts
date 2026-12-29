// docs/03-page-templates.md §Shared <head> contract — per-entity alternate map + symmetry gate (gate 8).
import { LOCALES, type Locale } from '@directory/data/types.ts';

export type Alternate = { hreflang: string; href: string };

/** Alternates for the locales an entity is INDEXABLE in (not merely present), plus x-default. */
export function buildAlternates(opts: { locales: Locale[]; urlFor: (locale: Locale) => string; xDefault?: Locale }): Alternate[] {
  const present = LOCALES.filter((l) => opts.locales.includes(l));
  if (present.length === 0) return [];
  const alternates: Alternate[] = present.map((l) => ({ hreflang: l, href: opts.urlFor(l) }));
  const xDefault = opts.xDefault ?? (present.includes('en') ? 'en' : present[0]!);
  return [...alternates, { hreflang: 'x-default', href: opts.urlFor(xDefault) }];
}

export type HreflangPage = { url: string; indexable: boolean; alternates: Alternate[] };

/** Every alternate must exist, be indexable, and link back; every set must include itself. */
export function checkSymmetry(pages: HreflangPage[]): string[] {
  const byUrl = new Map(pages.map((p) => [p.url, p]));
  const problems: string[] = [];
  for (const page of pages) {
    if (!page.indexable) {
      if (page.alternates.length > 0) problems.push(`${page.url} is noindex but carries hreflang`);
      continue;
    }
    if (page.alternates.length === 0) continue;
    const seen = new Set<string>();
    const languageHrefs = page.alternates.filter((a) => a.hreflang !== 'x-default').map((a) => a.href);
    for (const { hreflang, href } of page.alternates) {
      if (seen.has(hreflang)) problems.push(`${page.url} declares hreflang ${hreflang} more than once`);
      seen.add(hreflang);
      if (hreflang === 'x-default') {
        if (!languageHrefs.includes(href)) problems.push(`${page.url} → x-default ${href} is not one of its language alternates`);
        continue;
      }
      const target = byUrl.get(href);
      if (!target) problems.push(`${page.url} → hreflang ${hreflang} ${href} does not exist`);
      else if (!target.indexable) problems.push(`${page.url} → hreflang ${hreflang} ${href} is noindex`);
      else if (!target.alternates.some((a) => a.hreflang !== 'x-default' && a.href === page.url))
        problems.push(`${page.url} → hreflang ${hreflang} ${href} does not link back`);
    }
    if (!languageHrefs.includes(page.url)) problems.push(`${page.url} has no self-referencing alternate`);
  }
  return problems;
}

export function assertSymmetry(pages: HreflangPage[]): void {
  const problems = checkSymmetry(pages);
  if (problems.length > 0) throw new Error(`hreflang asymmetry (${problems.length}):\n${problems.join('\n')}`);
}
