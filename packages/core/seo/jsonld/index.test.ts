import { describe, expect, it } from 'vitest';
import {
  article, breadcrumbList, collectionPage, faqPage, itemList, organization, profilePage, serializeJsonLd, validateJsonLd, website,
} from './index.ts';

const ORG = 'https://x.test/#org';

describe('builders', () => {
  it('website carries the localised name, language, publisher and optional search action', () => {
    expect(website({ name: 'Free Creators', url: 'https://x.test/', inLanguage: 'en', publisherId: ORG })).toEqual({
      '@type': 'WebSite', '@id': 'https://x.test/#website', name: 'Free Creators', url: 'https://x.test/', inLanguage: 'en', publisher: { '@id': ORG },
    });
    expect(website({ name: 'n', url: 'https://x.test/de/', inLanguage: 'de', publisherId: ORG, searchUrlTemplate: 'https://x.test/de/?q={search_term_string}' }).potentialAction).toEqual({
      '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: 'https://x.test/de/?q={search_term_string}' }, 'query-input': 'required name=search_term_string',
    });
  });

  it('organization is one entity with a stable @id', () => {
    expect(organization({ id: ORG, name: 'Operator LLC', url: 'https://x.test/', logo: 'https://x.test/logo.png', sameAs: ['https://t.me/x'] })).toEqual({
      '@type': 'Organization', '@id': ORG, name: 'Operator LLC', url: 'https://x.test/', logo: 'https://x.test/logo.png', sameAs: ['https://t.me/x'],
    });
    expect(organization({ id: ORG, name: 'O', url: 'https://x.test/' })).not.toHaveProperty('logo');
  });

  it('itemList numbers positions from 1 and marks ordered lists', () => {
    expect(itemList({ items: [{ url: 'https://x.test/a/', name: 'A' }, { url: 'https://x.test/b/' }] })).toEqual({
      '@type': 'ItemList', numberOfItems: 2,
      itemListElement: [{ '@type': 'ListItem', position: 1, url: 'https://x.test/a/', name: 'A' }, { '@type': 'ListItem', position: 2, url: 'https://x.test/b/' }],
    });
    expect(itemList({ items: [], ordered: true }).itemListOrder).toBe('https://schema.org/ItemListOrderAscending');
  });

  it('profilePage wraps a Person with sameAs, locality and dateModified', () => {
    const p = profilePage({ url: 'https://x.test/creators/a/', name: 'Anna', handle: 'anna', sameAs: ['https://ig.test/anna'], addressLocality: 'Berlin', dateModified: '2026-08-02', image: 'https://x.test/i.webp' });
    expect(p).toEqual({
      '@type': 'ProfilePage', '@id': 'https://x.test/creators/a/', url: 'https://x.test/creators/a/', dateModified: '2026-08-02',
      mainEntity: { '@type': 'Person', name: 'Anna', alternateName: '@anna', sameAs: ['https://ig.test/anna'], address: { '@type': 'PostalAddress', addressLocality: 'Berlin' }, image: 'https://x.test/i.webp' },
    });
    const bare = profilePage({ url: 'u', name: 'A', handle: 'a', sameAs: [], dateModified: 'd' });
    expect(bare.mainEntity).not.toHaveProperty('address');
    expect(bare.mainEntity).not.toHaveProperty('image');
  });

  it('collectionPage, breadcrumbList, faqPage and article', () => {
    expect(collectionPage({ url: 'https://x.test/city/berlin/', name: 'Berlin', inLanguage: 'en', description: 'd' })).toEqual({
      '@type': 'CollectionPage', '@id': 'https://x.test/city/berlin/', url: 'https://x.test/city/berlin/', name: 'Berlin', inLanguage: 'en', description: 'd',
    });
    expect(collectionPage({ url: 'u', name: 'n', inLanguage: 'en' })).not.toHaveProperty('description');
    expect(breadcrumbList([{ name: 'Home', url: 'https://x.test/' }, { name: 'Berlin', url: 'https://x.test/city/berlin/' }])).toEqual({
      '@type': 'BreadcrumbList',
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://x.test/' }, { '@type': 'ListItem', position: 2, name: 'Berlin', item: 'https://x.test/city/berlin/' }],
    });
    expect(faqPage([{ q: 'Q?', a: 'A.' }])).toEqual({ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Q?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } }] });
    expect(article({ url: 'https://x.test/magazine/a/', headline: 'H', datePublished: '2026-01-01', dateModified: '2026-02-01', authorName: 'Ed', publisherId: ORG, inLanguage: 'en', description: 'd', image: 'i' })).toEqual({
      '@type': 'Article', '@id': 'https://x.test/magazine/a/#article', url: 'https://x.test/magazine/a/', mainEntityOfPage: 'https://x.test/magazine/a/', headline: 'H', description: 'd', image: 'i',
      datePublished: '2026-01-01', dateModified: '2026-02-01', author: { '@type': 'Person', name: 'Ed' }, publisher: { '@id': ORG }, inLanguage: 'en',
    });
    const bare = article({ url: 'u', headline: 'h', datePublished: 'p', dateModified: 'm', authorName: 'a', publisherId: ORG, inLanguage: 'en' });
    expect(bare).not.toHaveProperty('description');
    expect(bare).not.toHaveProperty('image');
  });
});

describe('validateJsonLd (gate 15)', () => {
  it('accepts every builder output', () => {
    for (const node of [
      website({ name: 'n', url: 'u', inLanguage: 'en', publisherId: ORG }),
      organization({ id: ORG, name: 'n', url: 'u' }),
      itemList({ items: [{ url: 'u' }] }),
      profilePage({ url: 'u', name: 'A', handle: 'a', sameAs: [], dateModified: 'd' }),
      collectionPage({ url: 'u', name: 'n', inLanguage: 'en' }),
      breadcrumbList([{ name: 'n', url: 'u' }]),
      faqPage([{ q: 'q', a: 'a' }]),
      article({ url: 'u', headline: 'h', datePublished: 'p', dateModified: 'm', authorName: 'a', publisherId: ORG, inLanguage: 'en' }),
    ]) expect(validateJsonLd(node), String(node['@type'])).toEqual([]);
  });

  it('reports missing required fields per declared type', () => {
    expect(validateJsonLd({ '@type': 'WebSite', name: 'n' })).toEqual(['WebSite: missing url', 'WebSite: missing inLanguage']);
    expect(validateJsonLd({ '@type': 'Organization', url: 'u' })).toEqual(['Organization: missing name']);
    expect(validateJsonLd({ '@type': 'CollectionPage', url: 'u' })).toEqual(['CollectionPage: missing name']);
    expect(validateJsonLd({ '@type': 'ProfilePage', mainEntity: { '@type': 'Person' } })).toEqual(['ProfilePage: missing dateModified', 'ProfilePage: mainEntity Person missing name']);
    expect(validateJsonLd({ '@type': 'ProfilePage', dateModified: 'd' })).toEqual(['ProfilePage: missing mainEntity']);
    expect(validateJsonLd({ '@type': 'Article', headline: 'h' })).toEqual(['Article: missing datePublished', 'Article: missing author']);
    expect(validateJsonLd({ '@type': 'Unknown' })).toEqual(['unknown @type Unknown']);
    expect(validateJsonLd({ name: 'x' })).toEqual(['node without @type']);
  });

  it('checks list elements', () => {
    expect(validateJsonLd({ '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', position: 1 }] })).toEqual(['ItemList: element 1 missing url']);
    expect(validateJsonLd({ '@type': 'ItemList', itemListElement: [{ '@type': 'ListItem', url: 'u' }] })).toEqual(['ItemList: element 1 missing position']);
    expect(validateJsonLd({ '@type': 'ItemList' })).toEqual(['ItemList: missing itemListElement']);
    expect(validateJsonLd({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'n' }] })).toEqual(['BreadcrumbList: element 1 missing item']);
    expect(validateJsonLd({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, item: 'u' }] })).toEqual(['BreadcrumbList: element 1 missing name']);
    expect(validateJsonLd({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', name: 'n', item: 'u' }] })).toEqual(['BreadcrumbList: element 1 missing position']);
    expect(validateJsonLd({ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'q' }] })).toEqual(['FAQPage: question 1 missing acceptedAnswer.text']);
    expect(validateJsonLd({ '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', acceptedAnswer: { text: 'a' } }] })).toEqual(['FAQPage: question 1 missing name']);
    expect(validateJsonLd({ '@type': 'FAQPage', mainEntity: [] })).toEqual(['FAQPage: needs at least one question']);
    expect(validateJsonLd({ '@type': 'FAQPage' })).toEqual(['FAQPage: needs at least one question']);
  });
});

describe('serializeJsonLd', () => {
  it('wraps nodes in one @graph and escapes < so </script> cannot break out', () => {
    const out = serializeJsonLd([organization({ id: ORG, name: 'a</script><b', url: 'u' })]);
    expect(JSON.parse(out)).toEqual({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', '@id': ORG, name: 'a</script><b', url: 'u' }] });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script>');
  });
});
