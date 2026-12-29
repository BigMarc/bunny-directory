// Title and meta patterns (prompts/15 §Title / meta, revised by docs/06 §D): "OnlyFans" at most once per <title>,
// the "| {brand}" suffix only where no ≥4-char site-name token is already in the title (gate 21).
// The site name is "OnlyFans Modelky Zdarma", so "zdarma" may also appear at most once per title: the free hub says "bez placení".
import type { Keywords } from '@directory/core/site/types.ts';
import { aktivnichOdkazu, clanku, copy, list, lower, modelek, odkazu, plural, profilu, uctu } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => `České OnlyFans modelky — ${profilu(n)} (${year})`,
    description: (n) => [`${modelek(n)} z Česka a Slovenska na OnlyFans, seřazených podle města a kategorie.`, 'Účty zdarma, zkušební přístupy a VIP profily na jednom místě, každý odkaz ověřený ručně.'],
  },

  creator: {
    // "OnlyFans" comes from the brand suffix; the place keeps the title unique per creator.
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` — ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      const label = { free: 'stránka zdarma', trial: 'zkušební přístup', vip: 'VIP stránka' } as const;
      const links = s.links.length === 0 ? '' : s.links.length === 1 ? `K dispozici je ${label[s.links[0]!]}.` : `${list(s.links.map((l) => label[l])).replace(/^./, (ch) => ch.toUpperCase())} na jednom místě.`;
      const where = s.platform === 'fansly' ? 'na Fansly' : s.platform === 'other' ? 'na vlastní platformě' : 'na OnlyFans';
      return [`${s.name} ${where}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, links, `Ověřeno: ${s.verified}.`].filter(Boolean);
    },
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${modelek(n)} ${c.locative} (${year})`,
    description: (s) => [
      `${modelek(s.count)} ${s.city.locative} na OnlyFans po ověření${s.topTags.length ? `: ${s.topTags.map(lower).join(', ')} a další` : ''}.`,
      `Stránky zdarma a zkušební přístupy od ${s.city.adjective}ch modelek, odkazy ověřené ručně (${s.year}).`,
    ],
  },

  category: {
    title: (c, n, year) => `${plural(c)} na OnlyFans — ${profilu(n)} (${year})`,
    description: (s) => [
      `${modelek(s.count)} se štítkem ${lower(s.category.label)} na OnlyFans v jednom seznamu, s odkazy zdarma i na zkušební přístup.`,
      s.topCities.length ? `Nejvíc jich je odsud: ${s.topCities.slice(0, 3).join(', ')}; každý profil ověřujeme ručně (${s.year}).` : `Každý profil ověřujeme ručně, žádný obsah neukládáme (${s.year}).`,
    ],
  },

  combo: {
    title: (s) => `${plural(s.category)} na OnlyFans ${s.city.locative} — ${modelek(s.count)}`,
    description: (s) => [`${modelek(s.count)} se štítkem ${lower(s.category.label)} ${s.city.locative} na OnlyFans, s ověřenými odkazy.`, `Stránky zdarma a zkušební přístupy na jednom místě, aktualizováno ${s.year}.`],
  },

  free: {
    title: (n, year) => `OnlyFans zdarma — ${uctu(n)} bez placení (${year})`,
    description: (s) => [`${uctu(s.count)} českých modelek na OnlyFans zdarma, s odkazy ověřenými ručně.`, `Co je stránka zdarma, co zkušební přístup a co VIP: krátký průvodce a celý seznam (${s.year}).`],
  },

  trials: {
    title: (n, year) => `OnlyFans zkušební verze — ${aktivnichOdkazu(n)} (${year})`,
    description: (s) => [`${odkazu(s.count)} na zkušební přístup zdarma od českých modelek na OnlyFans, každý ověřený ručně.`, `Co zkušební doba dává, jak dlouho trvá a na co si dát pozor před vypršením (${s.year}).`],
  },

  new: {
    title: (n, year) => `Nové české OnlyFans modelky — ${profilu(n)} (${year})`,
    description: (s) => [`${profilu(s.count)} českých modelek zařazených naposledy, v období ${s.from} až ${s.to}.`, 'Nové profily podle měst a kategorií, s ověřenými odkazy.'],
  },

  best: {
    title: (n, year) => `Nejlepší OnlyFans modelky — Top ${n} (${year})`,
    description: (s) => [`${profilu(s.shown)} českých modelek na OnlyFans s nejúplnějšími a nejčerstvějšími údaji v jednom žebříčku (${s.year}).`, 'Seřazeno podle kvality dat a aktivity, každý odkaz ověřujeme ručně.'],
  },

  magazine: {
    title: (year) => `OnlyFans magazín — návody a tipy česky (${year})`,
    description: (n) => ['Návody k hledání českých modelek, ke stránkám zdarma, k placení a k anonymitě.', `${clanku(n)} česky, ze zkušenosti, bez reklamy.`],
  },
};
