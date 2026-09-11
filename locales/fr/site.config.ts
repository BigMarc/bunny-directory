// Locale config for `fr` (prompts/12). Everything environment-specific comes from env; nothing here names the domain (gate 22).
// Imported by the verify CLI under plain Node: keep it free of runtime imports from other packages (types only) and of
// anything that needs a bundler. Same shape as locales/hu/site.config.ts; the Organization comes from the shared helper so
// all six locales carry one entity (docs/06 §C).
import type { Locale } from '@directory/data/types.ts';
import { organizationConfig } from '@directory/core/site/organization.ts';
import type { SiteConfig } from '@directory/core/site/types.ts';
import { imageBaseFor } from '@directory/core/images/picture.ts';

export const locale: Locale = 'fr';
export const siteUrl = (process.env.SITE_URL ?? 'http://localhost:4321/fr').replace(/\/+$/, '');
export const siteName = process.env.SITE_NAME ?? 'Créatrices OnlyFans Gratuites';

/** prompts/12 §Legal — every page must exist in dist (gate 20). legal.ts is checked against this list in fr-locale.test.ts. */
export const LEGAL_SLUGS = ['confidentialite', 'conditions', 'cookies', 'dmca', 'suppression', 'contact', 'notre-verification', 'mentions-legales', 'politique-mise-a-jour'] as const;
export const requiredPages = LEGAL_SLUGS.map((s) => `${s}/`);

/** Extra per-locale forbidden patterns for gate 23 (none for FR; the cross-deck list is added by the CLI). */
export const forbiddenPatterns: { re: RegExp; why: string }[] = [];

const today = process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10);

/** HREFLANG_PARTNERS="en:https://host/,fr:https://host/fr/" — only locales that are actually built. Defaults to this locale alone. */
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
  hreflang: 'fr', // serves FR, BE, CH, CA-QC — not fr-FR
  ogLocale: 'fr_FR',
  siteUrl,
  siteName,
  partners: partners(),
  imageBase: imageBaseFor(siteUrl),
  org: organizationConfig(siteUrl),
  contactEmail: process.env.CONTACT_EMAIL,
  indexNowKey: process.env.INDEXNOW_KEY,
  today,
  year: Number(today.slice(0, 4)),
};
