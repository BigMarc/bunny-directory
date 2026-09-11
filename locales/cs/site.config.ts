// Locale config for `cs` (prompts/15). Everything environment-specific comes from env; nothing here names the domain (gate 22).
// Imported by the verify CLI under plain Node: keep it free of runtime imports from other packages. Mirrors locales/hu.
import type { Locale } from '@directory/data/types.ts';
import type { SiteConfig } from '@directory/core/site/types.ts';
import { imageBaseFor } from '@directory/core/images/picture.ts';
import { organizationConfig } from '@directory/core/site/organization.ts';
import { COUNT_NOUNS, copy } from './copy.ts';
import { statics } from './legal.ts';

export const locale: Locale = 'cs';
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:4321/cs').replace(/\/+$/, '');
export const siteName = process.env.SITE_NAME ?? copy.siteName;
export const requiredPages = statics.map((p) => `${p.slug}/`);

/**
 * Gate 24 (prompts/15 §Acceptance): a count followed by the wrong Czech plural form anywhere in dist/ body text fails the build.
 * 1 → singular; 2–4 → nominative plural; 0 and 5+ → genitive plural. One entry per noun pluralCs is used with.
 * ponytail: counts are matched up to three digits, so a four-digit year before a noun ("ze srpna 2026 účet") is not a false
 * positive; widen the pattern if a locale ever lists 1000+ creators of one kind.
 */
export const forbiddenPatterns: { re: RegExp; why: string }[] = COUNT_NOUNS.flatMap(([one, few, many]) => [
  { re: new RegExp(`(?<![\\p{L}\\p{N}])(?:[05-9]|[1-9]\\d{1,2})\\s+(?:${one}|${few})(?![\\p{L}])`, 'u'), why: `pluralCs: "${one}/${few}" after 0 or n≥5 (want "${many}")` },
  { re: new RegExp(`(?<![\\p{L}\\p{N}])1\\s+(?:${few}|${many})(?![\\p{L}])`, 'u'), why: `pluralCs: "${few}/${many}" after 1 (want "${one}")` },
  { re: new RegExp(`(?<![\\p{L}\\p{N}])[2-4]\\s+(?:${one}|${many})(?![\\p{L}])`, 'u'), why: `pluralCs: "${one}/${many}" after 2–4 (want "${few}")` },
]);

const origin = new URL(siteUrl).origin;
const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);

/** HREFLANG_PARTNERS="en:https://host/,cs:https://host/cs/" — only locales that are actually built. Defaults to this locale alone. */
function partners(): Partial<Record<Locale, string>> {
  const raw = process.env.HREFLANG_PARTNERS;
  if (!raw) return { [locale]: `${siteUrl}/` };
  const out: Partial<Record<Locale, string>> = {};
  for (const pair of raw.split(',')) {
    const i = pair.indexOf(':');
    if (i > 0) out[pair.slice(0, i).trim() as Locale] = pair.slice(i + 1).trim().replace(/\/+$/, '') + '/';
  }
  return out;
}

export const config: SiteConfig = {
  locale,
  hreflang: 'cs',
  ogLocale: 'cs_CZ',
  siteUrl,
  siteName,
  partners: partners(),
  imageBase: imageBaseFor(siteUrl),
  org: organizationConfig(siteUrl), // ONE entity across all six locales (docs/06 §C)
  contactEmail: process.env.CONTACT_EMAIL,
  indexNowKey: process.env.INDEXNOW_KEY,
  today,
  year: Number(today.slice(0, 4)),
};
