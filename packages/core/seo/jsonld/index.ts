// One builder per type (docs/03). Each returns a typed node WITHOUT @context; head.astro
// serialises all nodes once into a single @graph. validateJsonLd is gate 15.

export type JsonLdNode = { '@type': string; [key: string]: unknown };

const compact = <T extends Record<string, unknown>>(obj: T): T =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as T;

export function website(o: { name: string; url: string; inLanguage: string; publisherId: string; searchUrlTemplate?: string }) {
  return compact({
    '@type': 'WebSite' as const,
    '@id': `${o.url}#website`,
    name: o.name,
    url: o.url,
    inLanguage: o.inLanguage,
    publisher: { '@id': o.publisherId },
    potentialAction: o.searchUrlTemplate
      ? { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: o.searchUrlTemplate }, 'query-input': 'required name=search_term_string' }
      : undefined,
  });
}

/** ONE entity across all six locales — same @id everywhere (docs/06 §C). */
export function organization(o: { id: string; name: string; url: string; logo?: string; sameAs?: string[] }) {
  return compact({ '@type': 'Organization' as const, '@id': o.id, name: o.name, url: o.url, logo: o.logo, sameAs: o.sameAs });
}

export function itemList(o: { items: { url: string; name?: string }[]; ordered?: boolean }) {
  return compact({
    '@type': 'ItemList' as const,
    itemListOrder: o.ordered ? 'https://schema.org/ItemListOrderAscending' : undefined,
    numberOfItems: o.items.length,
    itemListElement: o.items.map((it, i) => compact({ '@type': 'ListItem', position: i + 1, url: it.url, name: it.name })),
  });
}

export function profilePage(o: { url: string; name: string; handle: string; sameAs: string[]; addressLocality?: string; dateModified: string; image?: string }) {
  return {
    '@type': 'ProfilePage' as const,
    '@id': o.url,
    url: o.url,
    dateModified: o.dateModified,
    mainEntity: compact({
      '@type': 'Person',
      name: o.name,
      alternateName: `@${o.handle}`,
      sameAs: o.sameAs,
      address: o.addressLocality ? { '@type': 'PostalAddress', addressLocality: o.addressLocality } : undefined,
      image: o.image,
    }),
  };
}

export function collectionPage(o: { url: string; name: string; inLanguage: string; description?: string }) {
  return compact({ '@type': 'CollectionPage' as const, '@id': o.url, url: o.url, name: o.name, inLanguage: o.inLanguage, description: o.description });
}

export function breadcrumbList(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList' as const,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage' as const,
    mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  };
}

export function article(o: {
  url: string; headline: string; description?: string; image?: string; datePublished: string; dateModified: string;
  authorName: string; authorUrl?: string; publisherId: string; inLanguage: string;
}) {
  return compact({
    '@type': 'Article' as const,
    '@id': `${o.url}#article`,
    url: o.url,
    mainEntityOfPage: o.url,
    headline: o.headline,
    description: o.description,
    image: o.image,
    datePublished: o.datePublished,
    dateModified: o.dateModified,
    author: compact({ '@type': o.authorName.startsWith('Editorial team, ') ? 'Organization' : 'Person', name: o.authorName, '@id': o.authorUrl, url: o.authorUrl }),
    publisher: { '@id': o.publisherId },
    inLanguage: o.inLanguage,
  });
}

// ---------------------------------------------------------------------------
// Gate 15 — required fields per declared type (schema.org + Google rich-result minimums).
// ---------------------------------------------------------------------------

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null;
const REQUIRED: Record<string, string[]> = {
  WebSite: ['name', 'url', 'inLanguage'],
  WebPage: ['name', 'url', 'inLanguage'],
  Organization: ['name', 'url'],
  CollectionPage: ['name', 'url'],
  ProfilePage: ['dateModified', 'mainEntity'],
  Article: ['headline', 'datePublished', 'author'],
  ItemList: ['itemListElement'],
  BreadcrumbList: ['itemListElement'],
  FAQPage: [],
};

function checkElements(type: string, list: unknown, fields: string[], label: string, problems: string[]): void {
  const elements = Array.isArray(list) ? list : [];
  elements.forEach((el, i) => {
    for (const f of fields) if (!isObj(el) || el[f] === undefined) problems.push(`${type}: ${label} ${i + 1} missing ${f}`);
  });
}

export function validateJsonLd(node: unknown): string[] {
  if (!isObj(node) || typeof node['@type'] !== 'string') return ['node without @type'];
  const type = node['@type'];
  const required = REQUIRED[type];
  if (!required) return [`unknown @type ${type}`];
  const problems = required.filter((f) => node[f] === undefined).map((f) => `${type}: missing ${f}`);
  if (type === 'ProfilePage' && isObj(node.mainEntity) && node.mainEntity.name === undefined) problems.push('ProfilePage: mainEntity Person missing name');
  if (type === 'ItemList') checkElements(type, node.itemListElement, ['position', 'url'], 'element', problems);
  if (type === 'BreadcrumbList') checkElements(type, node.itemListElement, ['position', 'name', 'item'], 'element', problems);
  if (type === 'FAQPage') {
    const qs = Array.isArray(node.mainEntity) ? node.mainEntity : [];
    if (qs.length === 0) problems.push('FAQPage: needs at least one question');
    qs.forEach((q, i) => {
      if (!isObj(q) || q.name === undefined) problems.push(`FAQPage: question ${i + 1} missing name`);
      if (!isObj(q) || !isObj(q.acceptedAnswer) || q.acceptedAnswer.text === undefined) problems.push(`FAQPage: question ${i + 1} missing acceptedAnswer.text`);
    });
  }
  return problems;
}

/** Single @graph, serialised once; `<` escaped so a name can never close the script tag. */
export function serializeJsonLd(nodes: JsonLdNode[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
