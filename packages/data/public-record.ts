import { score } from './completeness.ts';
import type { Creator } from './types.ts';

export const TRIAL_MAX_AGE_DAYS = 30;

/**
 * What a page may show of a record (PLAN.md §4): the city and the photo only with permission, a trial link only when someone
 * opened it in the last 30 days, and no activity status, because no source backs it. Null when no page link is left.
 */
export function publicRecord(c: Creator, today: string): Creator | null {
  const age = (Date.parse(today) - Date.parse(c.links_checked ?? '')) / 86_400_000;
  const { trial, ...links } = c.links;
  if (trial && age >= 0 && age <= TRIAL_MAX_AGE_DAYS) Object.assign(links, { trial });
  const out: Creator = { ...c, city: c.city_ok ? c.city : undefined, images: c.photo_ok ? c.images : [], links, activity: undefined };
  out.completeness = score(out);
  return out.links.free || out.links.trial || out.links.vip ? out : null;
}
