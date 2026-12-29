// prompts/11-de.md §Title / meta patterns, revised per docs/06 §D: "OnlyFans" at most once per <title>, the
// `| {siteName}` suffix only where no site-name token is already present (gate 21). `brand()` enforces that.
import type { Keywords } from '@directory/core/site/types.ts';
import { fold } from '@directory/data/index-gates.ts';
import type { Creator, LinkType } from '@directory/data/types.ts';
import { copy } from './copy.ts';

const SITE = copy.siteName;
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const brandTokens = tokens(SITE);
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} und ${items[items.length - 1]}`);
const LINK_WORDS: Record<LinkType, string> = { free: 'Kostenlose Seite', trial: 'Probeabo', vip: 'VIP-Seite' };
const DACH = 'aus Deutschland, Österreich und der Schweiz';
const PLATFORM: Record<Creator['platform'], string> = { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'der eigenen Plattform' };

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((w) => brandTokens.includes(w)) ? title : `${title} | ${SITE}`),

  home: {
    title: (n, year) => `Deutsche OnlyFans Models — ${n} Accounts finden (${year})`,
    description: (n) => [`${n} deutsche OnlyFans Models aus DACH, nach Stadt und Kategorie sortiert.`, 'Kostenlose Accounts, Probeabos und VIP-Seiten auf einen Blick.'],
  },

  creator: {
    // The brand suffix carries the platform word for OnlyFans creators (docs/06 §D); other platforms are named.
    title: ({ name, handle, platform, place }) => `${name} (@${handle})${platform ? ` – ${platform}` : ''}${place ? ` aus ${place}` : ''} | ${SITE}`,
    description: ({ name, platform, place, tags, links, verified }) => [
      `${name} auf ${PLATFORM[platform]}${place ? `, aus ${place}` : ''}${tags.length ? `, ${tags.join(', ')}` : ''}.`,
      links.length ? `${list(links.map((l) => LINK_WORDS[l]))} verfügbar.` : 'Offizielle Links, keine Leaks.',
      `Zuletzt geprüft: ${verified}.`,
    ],
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${n} Models aus ${c.label} (${year})`,
    description: (s) => [`${s.count} OnlyFans Models aus ${s.city.label} und Umgebung.`, 'Kostenlose Seiten, Probeabos und VIP-Accounts, geprüft und täglich aktualisiert.'],
  },

  category: {
    title: (c, n, year) => `${c.label} OnlyFans Models — ${n} Accounts (${year})`,
    description: (s) => [
      `${s.count} ${s.category.label} OnlyFans Models ${DACH}.`,
      s.topCities.length ? `Die meisten aus ${list(s.topCities.slice(0, 3))}.` : '',
      'Kostenlose Seiten, Probeabos und VIP-Accounts, täglich aktualisiert.',
    ].filter(Boolean),
  },

  combo: {
    title: (s) => `${s.category.label} OnlyFans ${s.city.label} — ${s.count} Models`,
    description: (s) => [`${s.count} ${s.category.label} OnlyFans Models aus ${s.city.label}, geprüft und mit direktem Link zur offiziellen Seite.`, `Stand ${s.year}, täglich aktualisiert.`],
  },

  free: {
    title: (n, year) => `Free OnlyFans Deutschland — ${n} kostenlose Accounts (${year})`,
    description: (s) => [`${s.count} Free OnlyFans Accounts ${DACH}, die eine kostenlose Seite führen.`, 'Geprüft, ohne Leaks, mit direktem Link zur offiziellen Seite.'],
  },

  trials: {
    title: (n, year) => `OnlyFans Probeabo — ${n} gratis Testzugänge (${year})`,
    description: (s) => [`${s.count} OnlyFans Models mit aktivem Probeabo: zeitlich begrenzter Gratis-Testzugang zur vollen Seite.`, 'Geprüft und täglich aktualisiert.'],
  },

  new: {
    title: (n, year) => `Neue OnlyFans Models — ${n} neue Accounts (${year})`,
    description: (s) => [`Die ${s.count} neuesten OnlyFans Models im Verzeichnis, gelistet zwischen ${s.from} und ${s.to}.`, 'Geprüfte Accounts mit direkten Links, täglich aktualisiert.'],
  },

  best: {
    title: (n, year) => `Beste OnlyFans Models — Top ${n} (${year})`,
    description: (s) => [`Die Top ${s.shown} OnlyFans Models aus DACH, sortiert nach Datenqualität und Aktualität.`, 'Transparente Methodik, geprüfte Accounts, direkte Links.'],
  },

  magazine: {
    title: (year) => `OnlyFans Magazin — Ratgeber zu Free-Seiten, Probeabos und Sicherheit (${year})`,
    description: (n) => [`${n} Ratgeber-Artikel rund um OnlyFans im deutschsprachigen Raum: kostenlose Accounts finden, Probeabos verstehen, sicher und anonym bezahlen.`],
  },
};
