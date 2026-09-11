// Title and meta patterns (prompts/12 §Title / meta, revised by docs/06 §D): "OnlyFans" at most once per <title>,
// the "| {brand}" suffix only where no ≥4-char site-name token is already in the title (gate 21). On creator pages the
// platform word therefore comes from the suffix itself: "Léa (@lea) — Paris | Créatrices OnlyFans Gratuites".
import type { Keywords } from '@directory/core/site/types.ts';
import { copy } from './copy.ts';

const SITE_NAME = copy.siteName;
const fold = (s: string): string => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const tokens = (s: string): string[] => fold(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4);
const BRAND_TOKENS = new Set(tokens(SITE_NAME));
const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const pl = (n: number, one: string, many: string): string => `${n} ${n > 1 ? many : one}`;
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`);

export const keywords: Keywords = {
  brand: (title) => (tokens(title).some((t) => BRAND_TOKENS.has(t)) ? title : `${title} | ${SITE_NAME}`),

  home: {
    title: (n, year) => `OnlyFans Français — ${pl(n, 'créatrice', 'créatrices')} à découvrir (${year})`,
    description: (n) => [`${pl(n, 'créatrice francophone classée', 'créatrices francophones classées')} par ville, catégorie et langue.`, 'Pages gratuites, essais et comptes VIP réunis au même endroit, liens vérifiés à la main.'],
  },

  creator: {
    title: (s) => keywords.brand(`${s.name} (@${s.handle})${s.platform || s.place ? ` — ${[s.platform, s.place].filter(Boolean).join(' ')}` : ''}`),
    description: (s) => {
      const tags = s.tags.slice(0, 3).map(lower).join(', ');
      const label = { free: 'page gratuite', trial: 'essai gratuit', vip: 'page VIP' } as const;
      const links = s.links.length === 0 ? '' : s.links.length === 1 ? `${label[s.links[0]!].charAt(0).toUpperCase()}${label[s.links[0]!].slice(1)} disponible.` : `${list(s.links.map((l) => label[l])).charAt(0).toUpperCase()}${list(s.links.map((l) => label[l])).slice(1)} disponibles.`;
      // Three short sentences plus copy.descriptionPad. Sized so the running total lands in the 120–160 window gate 6
      // enforces rather than overflowing it, which would hard-trim to a mid-sentence ellipsis. See fr-locale.test.ts.
      const on = { onlyfans: 'sur OnlyFans', fansly: 'sur Fansly', other: 'sur sa plateforme' }[s.platform];
      return [`${s.name} ${on}${s.place ? `, ${s.place}` : ''}${tags ? `, ${tags}` : ''}.`, links, `Fiche vérifiée à la main en ${s.verified}.`].filter(Boolean);
    },
  },

  city: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${pl(n, 'créatrice', 'créatrices')} ${c.locative} (${year})`,
    description: (s) => [
      `${pl(s.count, 'créatrice vérifiée', 'créatrices vérifiées')} ${s.city.locative}${s.topTags.length ? ` : ${s.topTags.map(lower).join(', ')} et plus` : ''}.`,
      `Pages gratuites, essais et comptes VIP ${s.city.adjective === 'québécoises' || s.city.adjective === 'montréalaises' ? 'au Québec' : 'près de chez toi'}, liens contrôlés à la main (${s.year}).`,
    ],
  },

  category: {
    title: (c, n, year) => `OnlyFans ${c.label} — ${pl(n, 'créatrice', 'créatrices')} (${year})`,
    description: (s) => [
      `${pl(s.count, 'créatrice', 'créatrices')} ${lower(s.category.label)} sur une seule liste, avec pages gratuites et essais.`,
      s.topCities.length ? `Surtout ${list(s.topCities.slice(0, 3))} (${s.year}).` : `Chaque profil est contrôlé à la main (${s.year}).`,
    ],
  },

  combo: {
    title: (s) => `OnlyFans ${s.category.label} ${s.city.label} — ${pl(s.count, 'créatrice', 'créatrices')}`,
    description: (s) => [`${pl(s.count, 'créatrice', 'créatrices')} ${lower(s.category.label)} ${s.city.locative}, avec des liens vérifiés vers les pages officielles.`, `Pages gratuites et essais réunis, mis à jour en ${s.year}.`],
  },

  free: {
    title: (n, year) => `OnlyFans gratuit — ${pl(n, 'compte gratuit', 'comptes gratuits')} (${year})`,
    description: (s) => [`${pl(s.count, 'page gratuite', 'pages gratuites')} de créatrices francophones, chaque lien contrôlé à la main.`, `Ce qu'une page gratuite donne vraiment, et la liste complète (${s.year}).`],
  },

  trials: {
    title: (n, year) => `Essai gratuit OnlyFans — ${pl(n, 'lien actif', 'liens actifs')} (${year})`,
    description: (s) => [`${pl(s.count, 'essai gratuit actif', 'essais gratuits actifs')} chez des créatrices francophones, liens vérifiés un par un.`, `Ce que donne un essai et combien de temps il dure (${s.year}).`],
  },

  new: {
    title: (n, year) => `Nouvelles créatrices OnlyFans — ${pl(n, 'profil récent', 'profils récents')} (${year})`,
    description: (s) => [`Les ${s.count} profils francophones les plus récents, ajoutés entre ${s.from} et ${s.to}.`, 'Nouveaux profils classés par ville et catégorie, avec des liens vérifiés vers les pages officielles.'],
  },

  best: {
    title: (n, year) => `Meilleures créatrices OnlyFans — Top ${n} (${year})`,
    description: (s) => [`Les ${s.shown} profils francophones les plus complets et les plus récents dans un seul classement (${s.year}).`, 'Trié par qualité des données et activité, chaque lien contrôlé à la main.'],
  },

  magazine: {
    title: (year) => `Magazine OnlyFans — guides et conseils en français (${year})`,
    description: (n) => ['Des guides sur la recherche de créatrices, les pages gratuites, le paiement et la confidentialité.', `${pl(n, 'article écrit', 'articles écrits')} en français, sans publicité.`],
  },
};
