// The one place the French decks meet the engine. Route files only pick views from here.
// Article hub links are derived from the snapshot so an article never links a city or category hub that this build
// does not emit (gate 18): a hub exists only when at least one renderable, unsuppressed FR creator carries that city/tag.
import { sha256 } from '@directory/data/hash.ts';
import { isRenderable } from '@directory/data/index-gates.ts';
import { loadSnapshot } from '@directory/core/site/load.ts';
import { createSite } from '@directory/core/site/model.ts';
import { categories } from '../categories.ts';
import { cities } from '../cities.ts';
import { copy } from '../copy.ts';
import { keywords } from '../keywords.ts';
import { statics } from '../legal.ts';
import { buildArticles } from '../magazine.ts';
import { config } from '../site.config.ts';
import { slugs } from '../slugs.ts';

const { snapshot, suppression } = loadSnapshot(config.locale);
const pool = snapshot.filter((c) => isRenderable(c) && c.locales.includes(config.locale) && !suppression.has(sha256(`${c.platform}:${c.handle}`)));
const cityKeys = new Set(pool.map((c) => c.city));
const tagKeys = new Set(pool.flatMap((c) => c.tags));
const base = new URL(`${config.siteUrl}/`).pathname;
const hubs = {
  cities: cities.filter((c) => cityKeys.has(c.label)).map((c) => ({ label: c.label, href: `${base}${slugs.city}/${c.slug}/` })),
  categories: categories.filter((c) => tagKeys.has(c.id)).map((c) => ({ label: c.label, href: `${base}${slugs.category}/${c.slug}/` })),
};

export const site = createSite({ config, copy, keywords, slugs, cities, categories, articles: buildArticles(hubs), statics, snapshot, suppression });
