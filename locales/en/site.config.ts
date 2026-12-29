// Locale config for `en` (prompts/10). Everything environment-specific comes from env; nothing here names the domain (gate 22).
// Imported by the verify CLI under plain Node: keep it free of runtime imports from other packages.
import type { Locale } from '@directory/data/types.ts';
import { organizationConfig } from '@directory/core/site/organization.ts';
import type { SiteConfig } from '@directory/core/site/types.ts';
import { imageBaseFor } from '@directory/core/images/picture.ts';
import { copy } from './copy.ts';
import { statics } from './legal.ts';

export const locale: Locale = 'en';
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '');
export const siteName = process.env.SITE_NAME ?? copy.siteName;
export const requiredPages = statics.map((p) => `${p.slug}/`);

const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);

/** HREFLANG_PARTNERS="en:https://host/,hu:https://host/hu/" — only locales that are actually built. Defaults to this locale alone. */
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
  hreflang: 'en',
  ogLocale: 'en_US',
  siteUrl,
  siteName,
  partners: partners(),
  imageBase: imageBaseFor(siteUrl),
  org: organizationConfig(siteUrl),
  contactEmail: process.env.CONTACT_EMAIL,
  open: (process.env.X_ROBOTS_TAG ?? 'all') === 'all' && process.env.FIXTURES !== '1', // launched: indexed by default; set X_ROBOTS_TAG=noindex to close
  // Trial evidence is incomplete. Management and shared software are supporting utilities.
  noindex: ['free-trials', 'creators/management', 'software'],
  indexNowKey: process.env.INDEXNOW_KEY,
  today,
  year: Number(today.slice(0, 4)),
};
