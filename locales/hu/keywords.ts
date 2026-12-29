// Title and meta patterns (prompts/14 §Title / meta, revised by docs/06 §D): "OnlyFans" at most once per <title>,
// the "| {brand}" suffix only where no ≥4-char site-name token is already in the title (gate 21).
import type { Keywords } from '@directory/core/site/types.ts';
import { copy } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));
/** Prose-case a label: an all-caps first word (MILF, VIP oldal) stays, anything else gets a lower-case initial. */
const lower = (s: string): string => (s.split(' ')[0] === s.split(' ')[0]!.toUpperCase() ? s : s.charAt(0).toLowerCase() + s.slice(1));

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => `Magyar OnlyFans modellek — ${n} profil (${year})`,
    description: (n) => [`${n} magyar OnlyFans modell város és kategória szerint rendezve.`, 'Ingyenes oldalak, próbák és VIP profilok egy helyen, minden linket kézzel ellenőrzünk.'],
  },

  creator: {
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` — ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const where = s.platform === 'onlyfans' ? 'az OnlyFansen' : s.platform === 'fansly' ? 'a Fansly platformon' : 'a saját platformján';
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      const link = { free: 'Ingyenes oldal', trial: 'Ingyenes próba', vip: 'VIP oldal' } as const;
      const links = s.links.length === 0 ? '' : s.links.length === 1 ? `${link[s.links[0]!]} elérhető.` : `${s.links.map((l) => link[l]).map((l, i) => (i ? lower(l) : l)).join(', ').replace(/, ([^,]+)$/, ' és $1')} egy helyen.`;
      return [`${s.name} ${where}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, links, `Ellenőrizve: ${s.verified}.`].filter(Boolean);
    },
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${n} modell ${c.locative} (${year})`,
    description: (s) => [
      `${s.count} ellenőrzött OnlyFans modell ${s.city.locative}${s.topTags.length ? `: ${s.topTags.map(lower).join(', ')} és több` : ''}.`,
      `Ingyenes oldalak és próbák ${s.city.adjective} modellektől, kézzel ellenőrzött linkekkel (${s.year}).`,
    ],
  },

  category: {
    title: (c, n, year) => `${c.label} OnlyFans modellek — ${n} profil (${year})`,
    description: (s) => [
      `${s.count} ${lower(s.category.label)} OnlyFans modell egy listában, ingyenes és próba linkekkel.`,
      s.topCities.length ? `A legtöbben innen: ${s.topCities.slice(0, 3).join(', ')}; minden profilt kézzel ellenőrzünk (${s.year}).` : `Minden profilt kézzel ellenőrzünk, tartalmat nem tárolunk (${s.year}).`,
    ],
  },

  combo: {
    title: (s) => `${s.category.label} OnlyFans ${s.city.label} — ${s.count} modell`,
    description: (s) => [`${s.count} ${lower(s.category.label)} OnlyFans modell ${s.city.locative}, ellenőrzött linkekkel.`, `Ingyenes oldalak és próbák egy helyen, ${s.year}-ban frissítve.`],
  },

  free: {
    title: (n, year) => `Ingyenes OnlyFans — ${n} profil előfizetés nélkül (${year})`,
    description: (s) => [`${s.count} ingyenes OnlyFans oldal magyar modellektől, kézzel ellenőrzött linkekkel.`, `Mi az ingyenes oldal, mi a próba és mi a VIP: rövid útmutató és a teljes lista (${s.year}).`],
  },

  trials: {
    title: (n, year) => `OnlyFans ingyenes próba — ${n} aktív link (${year})`,
    description: (s) => [`${s.count} aktív OnlyFans ingyenes próba magyar modellektől, minden link kézzel ellenőrizve.`, `Mit ad egy próbaidőszak, meddig tart, és mire figyelj a lejárat előtt (${s.year}).`],
  },

  new: {
    title: (n, year) => `Új magyar OnlyFans modellek — ${n} friss profil (${year})`,
    description: (s) => [`A ${s.count} legfrissebb magyar OnlyFans modell, ${s.from} és ${s.to} között felvéve.`, 'Új profilok városok és kategóriák szerint, ellenőrzött linkekkel.'],
  },

  best: {
    title: (n, year) => `Legjobb OnlyFans modellek — Top ${n} (${year})`,
    description: (s) => [`A ${s.shown} legteljesebb és legfrissebb magyar OnlyFans profil egy rangsorban (${s.year}).`, 'Adatminőség és aktivitás alapján rendezve, minden linket kézzel ellenőrzünk.'],
  },

  magazine: {
    title: (year) => `OnlyFans magazin — útmutatók és tippek magyarul (${year})`,
    description: (n) => ['Útmutatók az OnlyFans kereséséről, az ingyenes oldalakról, a fizetésről és az adatvédelemről.', `${n} cikk magyarul, tapasztalatból írva, reklám nélkül.`],
  },
};
