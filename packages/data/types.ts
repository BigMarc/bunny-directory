// The Creator record, exactly as docs/02-url-and-data-model.md §B. Do not add fields.

export const LOCALES = ['en', 'de', 'fr', 'es', 'hu', 'cs'] as const;
export type Locale = (typeof LOCALES)[number];

export type LinkType = 'free' | 'trial' | 'vip';

export type Creator = {
  id: string; // stable UUID from source, or sha256(platform+handle)
  slug: string; // immutable
  name: string;
  handle: string;
  platform: 'onlyfans' | 'fansly' | 'other';

  verified_adult: true; // literal true. no other value renders.
  verification_source: string; // e.g. 'agency-roster' | 'manual-2026-08'
  suppressed: false; // true → never rendered, never in sitemap

  bio?: string; // source bio, sanitised, never used verbatim as meta description
  city?: string;
  country?: string; // ISO-3166-1 alpha-2
  languages: string[]; // ISO-639-1
  tags: string[]; // canonical IDs from the whitelist

  links: {
    free?: string; // free page
    trial?: string; // time-limited trial
    vip?: string; // paid page
    socials?: { platform: string; url: string }[];
  };

  images: { hash: string; w: number; h: number; primary: boolean }[];
  activity?: 'online' | 'recent' | 'unknown';
  first_seen: string; // ISO date, drives /new/ and freshness copy
  last_verified: string; // ISO date, drives dateModified

  locales: string[]; // computed
  completeness: number; // computed 0-100
  global?: boolean; // agency roster — appears in every locale
};
