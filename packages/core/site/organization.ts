// ONE Organization entity across all six locales (docs/06 §C): same @id, name and url on every page.
// Derived from the apex origin of SITE_URL, so no locale can drift and no domain is hardcoded (gate 22).
import type { SiteConfig } from './types.ts';

/** Shipped only while ORG_NAME is unset — identical in every locale so the entity never fragments. Set ORG_NAME before launch (docs/05 §B). */
export const ORG_NAME_PLACEHOLDER = 'Directory operator (ORG_NAME not set)';

export function organizationConfig(siteUrl: string, env: Record<string, string | undefined> = process.env): SiteConfig['org'] {
  const url = `${(env.ORG_URL ?? new URL(siteUrl).origin).replace(/\/+$/, '')}/`;
  const sameAs = env.ORG_SAME_AS?.split(',').map((s) => s.trim()).filter((s) => s !== '');
  return { id: `${url}#organization`, name: env.ORG_NAME ?? ORG_NAME_PLACEHOLDER, url, ...(sameAs && sameAs.length > 0 ? { sameAs } : {}) };
}
