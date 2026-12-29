// docs/02 §A + docs/06 §E — the localised URL segments of every locale, in one place so a page can
// build its hreflang alternates for entities that share a slug across locales (creators, static hubs).
import type { Locale } from '@directory/data/types.ts';

export type SlugMap = {
  free: string; trials: string; creator: string; city: string; category: string; new: string;
  magazine: string; method: string; removal: string; best: string;
  country?: string; // country hubs — prompts/13, es only in v1
};

export const SLUG_TABLE: Record<Locale, SlugMap> = {
  en: { free: 'free-onlyfans', trials: 'free-trials', creator: 'creators', city: 'city', category: 'category', new: 'new', magazine: 'magazine', method: 'how-we-verify', removal: 'removal', best: 'best' },
  de: { free: 'free-onlyfans', trials: 'gratis-testzugang', creator: 'models', city: 'stadt', category: 'kategorie', new: 'neu', magazine: 'magazin', method: 'so-pruefen-wir', removal: 'entfernung', best: 'beste' },
  fr: { free: 'onlyfans-gratuit', trials: 'essais-gratuits', creator: 'createurs', city: 'ville', category: 'categorie', new: 'nouveau', magazine: 'magazine', method: 'notre-verification', removal: 'suppression', best: 'meilleures' },
  es: { free: 'onlyfans-gratis', trials: 'pruebas-gratis', creator: 'creadoras', city: 'ciudad', category: 'categoria', new: 'nuevas', magazine: 'revista', method: 'como-verificamos', removal: 'eliminar-perfil', best: 'mejores', country: 'pais' },
  hu: { free: 'ingyenes-onlyfans', trials: 'ingyenes-probak', creator: 'modellek', city: 'varos', category: 'kategoria', new: 'uj', magazine: 'magazin', method: 'hogyan-ellenorzunk', removal: 'eltavolitas', best: 'legjobb' },
  cs: { free: 'onlyfans-zdarma', trials: 'zkusebni-verze-zdarma', creator: 'modelky', city: 'mesto', category: 'kategorie', new: 'nove', magazine: 'magazin', method: 'jak-overujeme', removal: 'odstraneni', best: 'nejlepsi' },
};
