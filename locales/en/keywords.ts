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
  free: 'Free page listed.',
  trial: 'Trial link listed. Check the end date.',
  vip: 'Paid page, no free one listed.',
  'free+trial': 'Free page and trial link listed.',
  'free+vip': 'Free page and a paid page.',
  'trial+vip': 'Free trial for a paid page.',
  'free+trial+vip': 'Free page, free trial and a paid page.',
};

const from10 = (n: number, withCount: string, without: string): string => (n >= 10 ? withCount : without);

export const keywords: Keywords = {
  previewTitle: (title, page) => `Preview: ${title}${page && page > 1 ? ` · ${page}` : ''}`,
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => from10(n, `Free OnlyFans: Pages and Trials Compared (${n} Entries)`, `Free OnlyFans Pages, Trials and Paid Access (${year})`),
    description: () => ['Free OnlyFans pages have no monthly price, but posts and messages can cost extra.', 'Compare a free page, a trial and a paid subscription.'],
  },

  creator: {
    title: (s) => {
      const account = `@${s.handle} on ${s.platform ?? 'OnlyFans'}`;
      const title = `${s.name} (${account})`;
      return title.length <= 60 ? title : account;
    },
    description: (s) => {
      const on = s.platform === 'fansly' ? ' on Fansly' : s.platform === 'other' ? '' : ' on OnlyFans';
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      return [`${s.handle ? `@${s.handle}` : s.name}${on}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, LINK_SENTENCE[s.links.join('+')] ?? LINK_SENTENCE['']!, 'Check the link date, offer terms and possible extras before you subscribe.'];
    },
  },

  city: {
    title: (c, n) => from10(n, `${n} Creators in ${c.label}`, `Creators in ${c.label}`),
    description: (s) => [
      `${s.count} ${s.count === 1 ? 'creator' : 'creators'} ${s.city.locative} who agreed to be listed${s.topTags.length ? `: ${list(s.topTags.map(lower))}` : ''}.`,
      'See who has a free page or a free trial and what still costs money.',
    ],
  },

  category: {
    title: (c, n) => from10(n, `${c.label} Creators: ${n} Accounts`, `${c.label} Creators`),
    description: (s) => [`${s.count} ${lower(s.category.label)} ${s.count === 1 ? 'creator' : 'creators'} who agreed to be listed, with links to the official pages.`, 'See who has a free page or a free trial and what costs extra.'],
  },

  combo: {
    title: (s) => `${s.category.label} Creators in ${s.city.label}`,
    description: (s) => [`${s.count} ${lower(s.category.label)} creators ${s.city.locative} who agreed to be listed.`, 'See who has a free page or a free trial, and go straight to the official page.'],
  },

  free: {
    title: (n) => from10(n, `Is OnlyFans Free? Costs and ${n} Listings`, 'Free OnlyFans Accounts and Optional Costs'),
    description: () => ['What does a free OnlyFans subscription include? Check the price of optional posts, messages and tips, and spot a trial before you follow.'],
  },

  trials: {
    title: () => 'OnlyFans Free Trial Dates and Renewal Checks',
    description: () => ['Find your trial end date, renewal price and cancellation deadline. Check what happens if a link expires or you see a charge you didn’t expect.'],
  },

  new: {
    title: (n) => from10(n, `New Creators: ${n} Directory Entries by Date`, 'New Creators in This Directory'),
    description: () => ['See how we order entries by their first recorded date and what a new listing can tell you about free pages, paid accounts and trial links.'],
  },

  best: {
    title: (n) => from10(n, `Best Documented Creators: Top ${n} by Details and Dates`, 'Best Documented Creators: How This Ranking Works'),
    description: () => ['Compare creators by the details and dates in their public entries.', 'See how the formula works and why it can’t tell you how often someone posts.'],
  },

  magazine: {
    title: () => 'OnlyFans Guides for Fans: Charges, Privacy and Scams',
    description: () => ['What fans ask about OnlyFans: disputing a charge, fake emails, leak sites, privacy on statements and links that won’t open, each fact linked to its source.'],
  },
};
