// ONE Organization entity across all locales (docs/06 §C): same @id, name and url on every page.
// Derived from the apex origin of SITE_URL, so no locale can drift and no domain is hardcoded (gate 22).
import type { SiteConfig } from './types.ts';

export const PENDING_OPERATOR = 'Operator not named yet';
export const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])$|\.test$/;

/** Throws for a public host without an operator name or a contact address: such a site may not go live. */
export function organizationConfig(siteUrl: string, env: Record<string, string | undefined> = process.env): SiteConfig['org'] {
  const { hostname, origin } = new URL(siteUrl);
  if (!LOCAL_HOST.test(hostname)) {
    const missing = ['ORG_NAME', 'CONTACT_EMAIL'].filter((key) => !env[key]?.trim());
    if (missing.length) throw new Error(`${missing.join(' and ')} missing: a public build must name its operator and a contact address`);
    if (!env.ORG_ADDRESS?.trim() || !env.CREATOR_RELATIONSHIP?.trim()) {
      throw new Error('Public builds require ORG_ADDRESS and the approved CREATOR_RELATIONSHIP disclosure');
    }
  }
  const url = `${(env.ORG_URL?.trim() || origin).replace(/\/+$/, '')}/`;
  const sameAs = env.ORG_SAME_AS?.split(',').map((s) => s.trim()).filter((s) => s !== '');
  return { id: `${url}#organization`, name: env.ORG_NAME?.trim() || PENDING_OPERATOR, url, ...(sameAs && sameAs.length > 0 ? { sameAs } : {}) };
}
