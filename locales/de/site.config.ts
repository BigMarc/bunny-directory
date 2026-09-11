// prompts/11-de.md §Locale config. Imported by `pnpm verify` under plain Node: it needs { locale, siteUrl, siteName, requiredPages }.
// Everything environment-specific comes from env; the domain is never written here (gate 22).
import { organizationConfig } from '@directory/core/site/organization.ts';
import type { SiteConfig } from '@directory/core/site/types.ts';
import { imageBaseFor } from '@directory/core/images/picture.ts';
import type { Locale } from '@directory/data/types.ts';
import { copy } from './copy.ts';
import { statics } from './legal.ts';

export const locale: Locale = 'de';
export const hreflang = 'de'; // not de-DE — this serves DE, AT, CH
export const countries = ['DE', 'AT', 'CH'] as const;
export const railwayService = 'web-de';
export const base = '/de';
export const creatorsWord = 'Models';
export const bestSlug = 'beste';

if (!process.env.SITE_URL && process.env.RAILWAY_ENVIRONMENT) throw new Error('SITE_URL is not set — a production build would emit wrong canonicals');
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:4321/de').replace(/\/+$/, '');
export const siteName = process.env.SITE_NAME ?? copy.siteName; // docs/06 §B: the brand string lives in copy.ts
export const requiredPages = statics.map((p) => `${p.slug}/`); // gate 20

const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);

/** HREFLANG_PARTNERS="en:https://host/,de:https://host/de/" — only locales that are actually built. Defaults to this locale alone. */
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
  hreflang,
  ogLocale: 'de_DE',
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
