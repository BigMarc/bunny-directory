// The one place the English decks meet the engine. Route files only pick views from here.
import { sha256 } from '@directory/data/hash.ts';
import { isRenderable } from '@directory/data/index-gates.ts';
import { loadSnapshot } from '@directory/core/site/load.ts';
import { createSite } from '@directory/core/site/model.ts';
import { categories } from '../categories.ts';
import { cities } from '../cities.ts';
import { copy } from '../copy.ts';
import { keywords } from '../keywords.ts';
import { statics } from '../legal.ts';
import { articles } from '../magazine.ts';
import { config } from '../site.config.ts';
import { slugs } from '../slugs.ts';

const { snapshot, suppression } = loadSnapshot(config.locale);

// The by-city guide links every city hub (prompts/10 §Magazine), and a hub only exists for a deck city with listed
// creators — so the article gets the hubs that will exist, never a link the build cannot serve (gate 18).
const base = new URL(`${config.siteUrl}/`).pathname;
const pool = snapshot.filter((c) => isRenderable(c) && c.locales.includes(config.locale) && !suppression.has(sha256(`${c.platform}:${c.handle}`)));
const cityHubs = cities.filter((city) => pool.some((c) => c.city === city.label)).map((city) => ({ label: city.label, href: `${base}${slugs.city}/${city.slug}/` }));
const categoryHubs = categories.filter((cat) => pool.some((c) => c.tags.includes(cat.id))).map((cat) => ({ label: cat.label, href: `${base}${slugs.category}/${cat.slug}/` }));

export const site = createSite({ config, copy, keywords, slugs, cities, categories, articles: articles({ cities: cityHubs, categories: categoryHubs }), statics, snapshot, suppression });
