import { score } from './completeness.ts';
import { containsBannedPattern, isRenderable } from './index-gates.ts';
import { isTag } from './tags.ts';
import { LOCALES, type Creator } from './types.ts';

export const TRIAL_MAX_AGE_DAYS = 30;

function recorded(value: string | undefined, day: string): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && value <= day &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
}

// Exact hosts only. A trial in a free or paid slot must never bypass the date check.
function destination(value?: string): URL | null {
  if (typeof value !== 'string' || !/^https:\/\/[^/?#\\\s@]+\/[^\\\s]*$/i.test(value)) return null;
  const url = URL.parse(value);
  return url && url.protocol === 'https:' && !url.username && !url.password && !url.port ? url : null;
}

const socialHosts: Record<string, string> = {
  x: 'x.com', twitter: 'twitter.com', instagram: 'instagram.com', telegram: 't.me', tiktok: 'tiktok.com',
  reddit: 'reddit.com', youtube: 'youtube.com', snapchat: 'snapchat.com', twitch: 'twitch.tv',
};

/**
 * What a page may show of a record (PLAN.md §4): the city and the photo only with permission, a trial link only when someone
 * opened it in the last 30 days, and no activity status, because no source backs it. Null when no page link is left.
 */
export function publicRecord(c: Creator, today: string): Creator | null {
  const day = today.slice(0, 10);
  if ('age' in c && c.age != null && (typeof c.age !== 'number' || !Number.isInteger(c.age) || c.age < 18)) return null;
  if (!recorded(day, day) || typeof c.verification_source !== 'string' || !isRenderable(c) || !recorded(c.consent, day) ||
      !recorded(c.first_seen, day) || !recorded(c.last_verified, day)) return null;
  if (!['onlyfans', 'fansly'].includes(c.platform) || !/^[a-z0-9._-]+$/i.test(c.handle) || !/^[a-z0-9-]+$/.test(c.slug)) return null;
  const text = [c.name, c.handle, c.slug, c.bio, c.city, ...c.tags, c.links.free, c.links.trial, c.links.vip,
    ...(c.links.socials ?? []).flatMap((s) => [s.platform, s.url])].join('|');
  if (LOCALES.some((locale) => containsBannedPattern(text, locale))) return null;

  const links_checked = recorded(c.links_checked, day) ? c.links_checked : undefined;
  const links: Creator['links'] = {};
  let freePath: string | undefined;
  for (const kind of ['free', 'trial', 'vip'] as const) {
    const url = destination(c.links[kind]);
    if (!url || url.hostname.replace(/^www\./, '') !== `${c.platform}.com`) continue;
    const [, handle, ...tail] = url.pathname.replace(/\/$/, '').split('/');
    if (handle?.toLowerCase() !== c.handle.toLowerCase()) continue;
    if (kind === 'trial') {
      if (!links_checked || Date.parse(day) - Date.parse(links_checked) > TRIAL_MAX_AGE_DAYS * 86_400_000 || !/^trial\/[\w.-]+$/.test(tail.join('/'))) continue;
    } else {
      if (tail.length && !/^c\d+$/.test(tail.join('/'))) continue;
      const path = url.pathname.toLowerCase().replace(/\/$/, '');
      if (kind === 'free') freePath = path;
      else if (path === freePath) return null;
    }
    // Never carry private parameters or guess whether removing them changes an offer.
    if (!/[?#]/.test(url.href)) links[kind] = url.href;
  }
  if (!links.free && !links.trial && !links.vip) return null;
  const socials = c.links.socials?.filter((s) => {
    const url = destination(s.url);
    return url && !/[?#]/.test(url.href) && url.pathname !== '/' && url.hostname.replace(/^www\./, '') === socialHosts[s.platform];
  });
  if (socials?.length) links.socials = socials;
  const images = c.photo_ok === true ? c.images.filter((i) => /^[a-f0-9]{16}$/.test(i.hash) && i.w > 0 && i.h > 0) : [];
  const out: Creator = {
    ...c, country: c.country && /^[A-Z]{2}$/.test(c.country) ? c.country : undefined, city: c.city_ok === true ? c.city : undefined, images, links, links_checked, activity: undefined,
    tags: [...new Set(c.tags.filter(isTag))], languages: [...new Set(c.languages.filter((l) => /^[a-z]{2}$/.test(l)))],
  };
  out.completeness = score(out);
  return out;
}
