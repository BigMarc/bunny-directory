// Title and meta patterns (prompts/13 §Title / meta, revised by docs/06 §D): "OnlyFans" at most once per <title>,
// the "| {brand}" suffix only where no ≥4-char site-name token (creadoras / onlyfans / gratis) is already in the title (gate 21).
// The country title puts the gentilicio first: "onlyfans mexicanas" is the query, not "onlyfans méxico".
import type { CategoryEntry, Keywords } from '@directory/core/site/types.ts';
import { copy } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const pl = (c: CategoryEntry): string => c.plural ?? lower(c.label);
/** Spanish agrees in number: "1 creadora", "7 creadoras". A hub can legitimately hold one creator (it is noindex there, but the text still shows). */
const qty = (count: number, one: string, many: string): string => `${count} ${count === 1 ? one : many}`;

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => `OnlyFans en Español — ${qty(n, 'creadora verificada', 'creadoras verificadas')} (${year})`,
    description: (n) => [`${qty(n, 'creadora hispanohablante', 'creadoras hispanohablantes')} por país, ciudad y categoría.`, 'Páginas gratis, pruebas y cuentas VIP en un solo sitio, con enlaces comprobados a mano.'],
  },

  creator: {
    // The model passes platform=null for OnlyFans creators: the brand suffix already carries the word (docs/06 §D rule 1).
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` — ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const where = s.platform === 'onlyfans' ? 'en OnlyFans' : s.platform === 'fansly' ? 'en Fansly' : 'en su plataforma';
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      const link = { free: 'página gratis', trial: 'prueba gratuita', vip: 'página VIP' } as const;
      const links = s.links.length === 0 ? '' : s.links.length === 1 ? `Con ${link[s.links[0]!]}.` : `Con ${s.links.map((l) => link[l]).join(', ').replace(/, ([^,]+)$/, ' y $1')}.`;
      return [`${s.name} ${where}${s.place ? `, ${s.place}` : ''}${tags ? `: ${tags}` : ''}.`, links, `Perfil verificado en ${s.verified}.`].filter(Boolean);
    },
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${qty(n, 'creadora', 'creadoras')} ${c.locative} (${year})`,
    description: (s) => [
      `${qty(s.count, 'creadora verificada', 'creadoras verificadas')} ${s.city.locative}${s.topTags.length ? `: ${s.topTags.map(lower).join(', ')} y más` : ''}.`,
      `Páginas gratis y pruebas gratuitas de creadoras ${s.city.adjective}, con enlaces comprobados a mano (${s.year}).`,
    ],
  },

  category: {
    title: (c, n, year) => `OnlyFans ${pl(c)} — ${qty(n, 'creadora', 'creadoras')} (${year})`,
    description: (s) => [
      `${qty(s.count, 'creadora', 'creadoras')} ${pl(s.category)} en una sola lista, con enlaces gratis y de prueba.`,
      s.topCities.length ? `La mayoría en ${s.topCities.slice(0, 3).join(', ')}; cada perfil comprobado a mano (${s.year}).` : `Cada perfil comprobado a mano, sin contenido alojado (${s.year}).`,
    ],
  },

  combo: {
    title: (s) => `OnlyFans ${pl(s.category)} ${s.city.locative} — ${qty(s.count, 'creadora', 'creadoras')}`,
    description: (s) => [`${qty(s.count, 'creadora', 'creadoras')} ${pl(s.category)} ${s.city.locative}, con enlaces verificados.`, `Páginas gratis y pruebas gratuitas en un solo sitio, actualizado en ${s.year}.`],
  },

  free: {
    title: (n, year) => `OnlyFans gratis — ${qty(n, 'cuenta gratuita', 'cuentas gratuitas')} (${year})`,
    description: (s) => [`${qty(s.count, 'cuenta gratuita', 'cuentas gratuitas')} de creadoras hispanohablantes, con enlaces comprobados a mano.`, `Qué es una página gratis, qué es una prueba y qué es VIP: guía corta y lista completa (${s.year}).`],
  },

  trials: {
    title: (n, year) => `Prueba gratis OnlyFans — ${qty(n, 'enlace activo', 'enlaces activos')} (${year})`,
    description: (s) => [`${qty(s.count, 'prueba gratuita activa', 'pruebas gratuitas activas')} de creadoras hispanohablantes, cada enlace comprobado a mano.`, `Qué incluye una prueba, cuánto dura y qué vigilar antes de que termine (${s.year}).`],
  },

  new: {
    title: (n, year) => `Nuevas creadoras OnlyFans — ${qty(n, 'perfil reciente', 'perfiles recientes')} (${year})`,
    description: (s) => [`Las ${s.count} creadoras más recientes del directorio, incorporadas entre ${s.from} y ${s.to}.`, 'Perfiles nuevos por país, ciudad y categoría, con enlaces verificados.'],
  },

  best: {
    title: (n, year) => `Mejores creadoras OnlyFans — Top ${n} (${year})`,
    description: (s) => [`Los ${s.shown} perfiles más completos y recientes del directorio en español, en un solo ranking (${s.year}).`, 'Ordenados por calidad de datos y actividad; cada enlace comprobado a mano.'],
  },

  country: {
    title: (c, n, year) => `OnlyFans ${c.gentilicio} — ${qty(n, 'creadora', 'creadoras')} de ${c.label} (${year})`,
    description: (s) => [
      `${qty(s.count, 'creadora verificada', 'creadoras verificadas')} de ${s.country.label}. Páginas gratis, pruebas gratuitas y cuentas VIP, actualizado a diario.`,
      s.cities.length ? `Por ciudad: ${s.cities.slice(0, 3).map((c) => c.label).join(', ')} y más (${s.year}).` : `Perfiles ordenados por actividad y categoría (${s.year}).`,
    ],
  },

  magazine: {
    title: (year) => `Revista — guías sobre OnlyFans en español (${year})`,
    description: (n) => ['Guías sobre cómo buscar creadoras, cómo funcionan las páginas gratis, cómo pagar con discreción y qué hay en cada país.', `${n} artículos en español, escritos desde la experiencia, sin publicidad.`],
  },
};
