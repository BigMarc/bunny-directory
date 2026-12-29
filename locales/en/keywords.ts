// Title and meta patterns: ≤60 and 120–155 chars, "OnlyFans" at most once per <title>, the "| {brand}" suffix only where
// no ≥4-char site-name token is already in the title (gate 21). A number appears only from 10 creators (PLAN.md).
import type { Keywords } from '@directory/core/site/types.ts';
import { copy } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));
const lower = (s: string): string => (s === s.toUpperCase() || s === 'Asian' || s === 'Latina' ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

const LINK_SENTENCE: Record<string, string> = {
  '': 'Official links only.',
  free: 'Free page available.',
  trial: 'Free trial link available.',
  vip: 'Paid page, no free one listed.',
  'free+trial': 'Free page and free trial available.',
  'free+vip': 'Free page and a paid page.',
  'trial+vip': 'Free trial for a paid page.',
  'free+trial+vip': 'Free page, free trial and a paid page.',
};

const from10 = (n: number, withCount: string, without: string): string => (n >= 10 ? withCount : without);

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => from10(n, `Free OnlyFans: What It Costs, With ${n} Creators to Follow`, `Free OnlyFans: What Is Free and What Costs Money (${year})`),
    description: () => ['Free OnlyFans pages have no monthly price, but posts and messages can cost extra.', 'See what is free, how trials end and who offers one.'],
  },

  creator: {
    // The platform word is carried by the brand suffix, so the title never repeats it (gate 21). For Fansly/other the platform is passed in.
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` – ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const on = s.platform === 'fansly' ? ' on Fansly' : s.platform === 'other' ? '' : ' on OnlyFans';
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      return [`${s.name}${on}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, LINK_SENTENCE[s.links.join('+')] ?? LINK_SENTENCE['']!, 'See what is free, what costs money and where the official links go.'];
    },
  },

  city: {
    title: (c, n) => from10(n, `OnlyFans ${c.label}: ${n} Creators`, `OnlyFans ${c.label}: Creators Listed Here`),
    description: (s) => [
      `${s.count} OnlyFans ${s.count === 1 ? 'creator' : 'creators'} ${s.city.locative} who agreed to be listed${s.topTags.length ? `: ${list(s.topTags.map(lower))}` : ''}.`,
      'See who has a free page or a free trial and what still costs money.',
    ],
  },

  category: {
    title: (c, n) => from10(n, `${c.label} OnlyFans Creators: ${n} Accounts`, `${c.label} OnlyFans Creators`),
    description: (s) => [`${s.count} ${lower(s.category.label)} ${s.count === 1 ? 'creator' : 'creators'} who agreed to be listed, with links to the official pages.`, 'See who has a free page or a free trial and what costs extra.'],
  },

  combo: {
    title: (s) => `${s.category.label} OnlyFans Creators in ${s.city.label}`,
    description: (s) => [`${s.count} ${lower(s.category.label)} creators ${s.city.locative} who agreed to be listed.`, 'See who has a free page or a free trial, and go straight to the official page.'],
  },

  free: {
    title: (n) => from10(n, `Free OnlyFans Accounts: ${n} Pages Listed`, 'Free OnlyFans Accounts: What You Get for Nothing'),
    description: () => ['A free OnlyFans account has no monthly price, but locked posts and messages still cost money.', 'What you get, what to check and who has one.'],
  },

  trials: {
    title: () => 'OnlyFans Free Trial: How It Works and What to Check',
    description: () => ['An OnlyFans free trial opens a paid page for a limited time.', 'What it covers, when it can cost money, and how to stop a renewal on three platforms.'],
  },

  new: {
    title: (n) => from10(n, `New OnlyFans Creators: ${n} Recently Added`, 'New OnlyFans Creators in This Directory'),
    description: () => ['The newest OnlyFans creators in this directory, with the most recent entry first.', 'See who has a free page or a free trial and what costs extra.'],
  },

  best: {
    title: (n) => from10(n, `Best OnlyFans Creators: Top ${n} by Complete Details`, 'Best OnlyFans Creators: How This Ranking Works'),
    description: () => ['The most complete creator entries in this directory, sorted by a fixed formula.', 'It ranks the details of an entry, not looks, content or price.'],
  },

  magazine: {
    title: () => 'OnlyFans Guides: Search and Privacy Explained',
    description: () => ['Short guides for fans, with a source for every statement: why the OnlyFans search finds nothing, and who can see that you subscribed.'],
  },
};
