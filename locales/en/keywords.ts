// Title and meta patterns (prompts/10 §Title / meta, revised by docs/06 §D): "OnlyFans" at most once per <title>,
// the "| {brand}" suffix only where no ≥4-char site-name token is already in the title (gate 21). The free-hub
// pattern is the decided replacement from docs/investigations/core-engine-findings.md §2.
import type { Keywords } from '@directory/core/site/types.ts';
import { copy } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

const LINK_SENTENCE: Record<string, string> = {
  '': 'Official links only.',
  free: 'Free page available.',
  trial: 'Free trial link available.',
  vip: 'VIP page, no free tier.',
  'free+trial': 'Free page and free trial available.',
  'free+vip': 'Free page plus a VIP subscription.',
  'trial+vip': 'Free trial plus a VIP subscription.',
  'free+trial+vip': 'Free page, free trial and VIP subscription.',
};

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => `OnlyFans Finder — Search ${n} Creators by City & Category (${year})`,
    description: (n) => [`Search ${n} verified creators by city, category and language.`, 'Free pages, trials and VIP links in one place.', 'Updated weekly, every link checked by hand.'],
  },

  creator: {
    // The platform word is carried by the brand suffix, so the title never repeats it (gate 21). For Fansly/other the platform is passed in.
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` — ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const on = s.platform === 'fansly' ? ' on Fansly' : s.platform === 'other' ? '' : ' on OnlyFans';
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      return [`${s.name}${on}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, LINK_SENTENCE[s.links.join('+')] ?? LINK_SENTENCE['']!, `Last verified ${s.verified}.`];
    },
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${n} Creators in ${c.label} (${year})`,
    description: (s) => [
      `${s.count} verified creators ${s.city.locative}${s.topTags.length ? `: ${list(s.topTags.map(lower))} and more` : ''}.`,
      `Free pages, trials and VIP links from ${s.city.adjective} accounts, checked by hand (${s.year}).`,
    ],
  },

  category: {
    title: (c, n, year) => `${c.label} OnlyFans Creators — ${n} Accounts (${year})`,
    description: (s) => [
      `${s.count} ${lower(s.category.label)} creators in one list, with free page and trial links.`,
      s.topCities.length ? `Most are in ${list(s.topCities.slice(0, 3))}; every profile is checked by hand (${s.year}).` : `Every profile is verified and rechecked on a schedule (${s.year}).`,
    ],
  },

  combo: {
    title: (s) => `${s.category.label} OnlyFans ${s.city.label} — ${s.count} Creators`,
    description: (s) => [`${s.count} ${lower(s.category.label)} creators ${s.city.locative}, with verified official links.`, `Free pages and trials in one place, updated ${s.year}.`],
  },

  free: {
    title: (n, year) => `Free OnlyFans Accounts — ${n} Pages Without a Paywall (${year})`,
    description: (s) => [`${s.count} free OnlyFans pages from verified creators, every link checked by hand.`, `What a free page includes, how trials differ, and the full list (${s.year}).`],
  },

  trials: {
    title: (n, year) => `OnlyFans Free Trials — ${n} Active Trial Links (${year})`,
    description: (s) => [`${s.count} active OnlyFans free trial links from verified creators, checked by hand.`, `What a trial gives you, how long it lasts, and what happens when it ends (${s.year}).`],
  },

  new: {
    title: (n, year) => `New OnlyFans Creators — ${n} Recently Added (${year})`,
    description: (s) => [`The ${s.count} newest creators in the index, added between ${s.from} and ${s.to}.`, 'New accounts by city and category, with verified links.'],
  },

  best: {
    title: (n, year) => `Best OnlyFans Creators — Top ${n} (${year})`,
    description: (s) => [`The ${s.shown} most complete and most recently verified creator profiles, ranked (${s.year}).`, 'Sorted by data quality and activity, every link checked by hand.'],
  },

  magazine: {
    title: (year) => `OnlyFans Guides — Finding, Checking and Following Creators (${year})`,
    description: (n) => ['Plain guides to finding creators, free pages versus trials, search problems, and billing privacy.', `${n} articles, written from experience, no ads.`],
  },
};
