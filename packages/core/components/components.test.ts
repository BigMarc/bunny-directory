import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import { extractPage } from '../gates/extract.ts';
import Picture from '../images/Picture.astro';
import Base from '../layouts/Base.astro';
import Head from '../seo/head.astro';
import { organization } from '../seo/jsonld/index.ts';
import AgeNotice from './AgeNotice.astro';
import Breadcrumbs from './Breadcrumbs.astro';
import CreatorCard from './CreatorCard.astro';
import CreatorGrid from './CreatorGrid.astro';
import DataTable from './DataTable.astro';
import FacetNav from './FacetNav.astro';
import Faq from './Faq.astro';
import Footer from './Footer.astro';
import LinkButtons from './LinkButtons.astro';
import Pagination from './Pagination.astro';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});
const render = (component: Parameters<AstroContainer['renderToString']>[0], props: Record<string, unknown>, slots?: Record<string, string>) =>
  container.renderToString(component, { props, ...(slots ? { slots } : {}) });

const headProps = {
  title: 'Anna (@anna) — OnlyFans Berlin | Free Creators',
  description: 'd'.repeat(130),
  canonical: 'https://x.test/creators/anna-anna/',
  alternates: [
    { hreflang: 'en', href: 'https://x.test/creators/anna-anna/' },
    { hreflang: 'de', href: 'https://x.test/de/models/anna-anna/' },
    { hreflang: 'x-default', href: 'https://x.test/creators/anna-anna/' },
  ],
  robots: 'index' as const,
  jsonld: [organization({ id: 'https://x.test/#org', name: 'Op <LLC>', url: 'https://x.test/' })],
  og: { siteName: 'Free Creators', locale: 'en', type: 'profile' as const, image: 'https://x.test/img/h-640.webp' },
  lcp: { href: 'https://x.test/img/h-640.avif', imagesrcset: 'https://x.test/img/h-320.avif 320w', imagesizes: '(max-width: 600px) 50vw, 25vw' },
};

describe('head.astro', () => {
  it('renders the <head> contract in order, absolute og:url, and one @graph script', async () => {
    const html = await render(Head, headProps);
    const order = ['<title>', 'name="description"', 'rel="canonical"', 'hreflang="en"', 'hreflang="de"', 'hreflang="x-default"', 'name="robots"', 'name="rating" content="adult"', 'rel="preload" as="image"', 'property="og:'];
    const idx = order.map((s) => html.indexOf(s));
    expect(idx.every((i) => i >= 0), html).toBe(true);
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
    expect(html).toContain('content="index,follow,max-image-preview:large,max-snippet:-1"');
    expect(html).toContain('<meta property="og:url" content="https://x.test/creators/anna-anna/">');
    expect(html).toContain('property="og:type" content="profile"');
    expect(html).toContain('property="og:image" content="https://x.test/img/h-640.webp"');
    expect(html).toContain('fetchpriority="high"');
    expect(html.match(/application\/ld\+json/g)).toHaveLength(1);
    const page = extractPage(html, 'creators/anna-anna/index.html', 'https://x.test');
    expect(page.title).toBe(headProps.title);
    expect(page.canonical).toBe(headProps.canonical);
    expect(page.alternates).toEqual(headProps.alternates);
    expect(page.jsonld).toEqual([{ '@type': 'Organization', '@id': 'https://x.test/#org', name: 'Op <LLC>', url: 'https://x.test/' }]);
    expect(html).toContain('\\u003cLLC>');
  });

  it('renders noindex,follow without alternates or preload, and prev/next when given', async () => {
    const html = await render(Head, { ...headProps, robots: 'noindex', alternates: [], lcp: undefined, prev: 'https://x.test/city/berlin/', next: 'https://x.test/city/berlin/3/' });
    expect(html).toContain('content="noindex,follow"');
    expect(html).not.toContain('hreflang');
    expect(html).not.toContain('preload');
    expect(html).toContain('<link rel="prev" href="https://x.test/city/berlin/">');
    expect(html).toContain('<link rel="next" href="https://x.test/city/berlin/3/">');
  });
});

const image = { hash: 'h1', w: 1200, h: 1600 };

describe('Picture.astro', () => {
  it('emits AVIF + WebP sources over three widths and an img with explicit dimensions, lazy by default', async () => {
    const html = await render(Picture, { image, alt: 'Anna, creator from Berlin', imageBase: '/img', sizes: '(max-width: 600px) 50vw, 25vw' });
    expect(html).toContain('<source type="image/avif" srcset="/img/h1-320.avif 320w, /img/h1-640.avif 640w, /img/h1-960.avif 960w" sizes="(max-width: 600px) 50vw, 25vw">');
    expect(html).toContain('<source type="image/webp" srcset="/img/h1-320.webp 320w, /img/h1-640.webp 640w, /img/h1-960.webp 960w"');
    expect(html).toMatch(/<img[^>]*src="\/img\/h1-640\.webp"/);
    expect(html).toMatch(/<img[^>]*width="640"[^>]*height="853"/);
    expect(html).toMatch(/<img[^>]*alt="Anna, creator from Berlin"/);
    expect(html).toMatch(/<img[^>]*loading="lazy"[^>]*decoding="async"/);
    expect(html).not.toContain('fetchpriority');
  });
  it('is eager without a priority hint: above the fold is not the same as the LCP element', async () => {
    const html = await render(Picture, { image, alt: 'a', imageBase: '/img', sizes: '100vw', eager: true });
    expect(html).toMatch(/<img[^>]*loading="eager"/);
    expect(html).not.toContain('fetchpriority');
    expect(html).not.toContain('decoding="async"');
  });

  it('marks only an explicit priority image high, and that implies eager', async () => {
    const html = await render(Picture, { image, alt: 'a', imageBase: '/img', sizes: '100vw', priority: true });
    expect(html).toMatch(/<img[^>]*loading="eager"[^>]*fetchpriority="high"/);
  });
});

const card = {
  href: '/creators/anna-anna/', name: 'Anna', handle: 'anna', city: 'Berlin', tags: ['Blonde', 'Fit'], links: { free: 'https://of.test/anna', vip: 'https://of.test/anna/vip' },
  image, imageBase: '/img', alt: 'Anna, creator from Berlin', labels: { free: 'Free', trial: 'Trial', vip: 'VIP' },
};

describe('CreatorCard / CreatorGrid', () => {
  it('renders one link per card with name, handle, city, tags and link badges — no nested lists', async () => {
    const html = await render(CreatorCard, card);
    expect(html).toContain('href="/creators/anna-anna/"');
    expect(html).toContain('@anna');
    expect(html).toContain('Berlin');
    expect(html).toContain('Blonde');
    expect(html).toContain('>Free<');
    expect(html).toContain('>VIP<');
    expect(html).not.toContain('>Trial<');
    expect(html).not.toContain('card-meta');
    expect(await render(CreatorCard, { ...card, meta: 'OnlyFans · Links checked 28 December 2026' })).toContain('<span class="card-meta">OnlyFans · Links checked 28 December 2026</span>');
    expect(html).not.toContain('<ul');
    expect(html).toMatch(/<img[^>]*loading="lazy"/);
  });
  it('sends the name to the directory page and each badge straight to the platform', async () => {
    const html = await render(CreatorCard, card);
    // the card body is one internal link; the badges are outbound, and never nested inside it
    expect(html.match(/<a [^>]*href="\/creators\/anna-anna\/"/g)).toHaveLength(1);
    expect(html).toContain('href="https://of.test/anna"');
    expect(html).toContain('href="https://of.test/anna/vip"');
    expect(html.match(/rel="nofollow sponsored noopener"/g)).toHaveLength(2);
    expect(html.indexOf('</a>')).toBeLessThan(html.indexOf('card-links'));
  });
  it('renders a same-aspect placeholder when there is no image', async () => {
    const html = await render(CreatorCard, { ...card, image: undefined, city: undefined, tags: [], links: {} });
    expect(html).not.toContain('<img');
    expect(html).toContain('class="ph"');
  });
  it('grid is a data-nocopy <ul> whose first N cards are eager, with EXACTLY ONE high-priority image', async () => {
    const html = await render(CreatorGrid, { items: [card, { ...card, href: '/creators/b-b/', name: 'B', handle: 'b' }, { ...card, href: '/creators/c-c/', name: 'C', handle: 'c' }], eagerCount: 2, heading: 'Creators in Berlin' });
    expect(html).toContain('<ul class="grid" data-nocopy>');
    expect(html).toContain('<h2>Creators in Berlin</h2>');
    expect(html.match(/loading="eager"/g)).toHaveLength(2);
    expect(html.match(/loading="lazy"/g)).toHaveLength(1);
    // more than one high-priority hint competes with the LCP element and delays it
    expect(html.match(/fetchpriority="high"/g)).toHaveLength(1);
  });

  it('gives no priority hint at all when the grid is not the LCP block', async () => {
    const html = await render(CreatorGrid, { items: [card, { ...card, href: '/creators/b-b/', name: 'B', handle: 'b' }], eagerCount: 0 });
    expect(html).not.toContain('fetchpriority');
    expect(html.match(/loading="lazy"/g)).toHaveLength(2);
  });
});

describe('LinkButtons', () => {
  it('renders only the link types present, each nofollow sponsored noopener in a new tab', async () => {
    const html = await render(LinkButtons, { links: { free: 'https://of.test/anna', trial: 'https://of.test/anna/trial' }, labels: { free: 'Free page', trial: 'Free trial', vip: 'VIP' } });
    expect(html.match(/<a /g)).toHaveLength(2);
    expect(html.match(/rel="nofollow sponsored noopener"/g)).toHaveLength(2);
    expect(html.match(/target="_blank"/g)).toHaveLength(2);
    expect(html).toContain('class="btn btn-free"');
    expect(html).not.toContain('VIP');
  });
});

describe('DataTable', () => {
  it('omits empty rows entirely and links item rows', async () => {
    const html = await render(DataTable, { caption: 'Details', rows: [{ label: 'City', value: 'Berlin' }, { label: 'Country', value: undefined }, { label: 'Activity', value: null }, { label: 'Tags', items: [{ label: 'Blonde', href: '/category/blonde/' }] }] });
    expect(html).toContain('<caption>Details</caption>');
    expect(html).toContain('<th scope="row">City</th><td>Berlin</td>');
    expect(html).not.toContain('Country');
    expect(html).not.toContain('Activity');
    expect(html).toContain('<a href="/category/blonde/">Blonde</a>');
  });
});

describe('Faq / Breadcrumbs / FacetNav / Pagination / AgeNotice / Footer', () => {
  it('Faq uses native details/summary', async () => {
    const html = await render(Faq, { heading: 'FAQ', items: [{ q: 'Is it free?', a: 'Yes.' }] });
    expect(html).toContain('<h2>FAQ</h2>');
    expect(html).toContain('<details><summary>Is it free?</summary><p>Yes.</p></details>');
  });
  it('Breadcrumbs is a labelled nav with the current page unlinked', async () => {
    const html = await render(Breadcrumbs, { label: 'Breadcrumb', items: [{ href: '/', label: 'Home' }, { href: '/city/berlin/', label: 'Berlin' }, { label: 'Anna' }] });
    expect(html).toContain('<nav class="crumbs" aria-label="Breadcrumb">');
    expect(html).toContain('<a href="/city/berlin/">Berlin</a>');
    expect(html).toContain('<span aria-current="page">Anna</span>');
  });
  it('FacetNav lists links with optional counts', async () => {
    const html = await render(FacetNav, { heading: 'Cities', items: [{ href: '/city/berlin/', label: 'Berlin', count: 12 }, { href: '/city/wien/', label: 'Wien' }] });
    expect(html).toContain('<nav class="facets" aria-label="Cities">');
    expect(html).toContain('<a href="/city/berlin/">Berlin <span class="count">12</span></a>');
    expect(html).toContain('<a href="/city/wien/">Wien</a>');
  });
  it('Pagination renders rel prev/next and nothing for a single page', async () => {
    const labels = { nav: 'Pages', prev: 'Previous', next: 'Next', current: 'Page 2 of 3' };
    const html = await render(Pagination, { current: 2, total: 3, hrefFor: (n: number) => (n === 1 ? '/city/berlin/' : `/city/berlin/${n}/`), labels });
    expect(html).toContain('<a rel="prev" href="/city/berlin/">Previous</a>');
    expect(html).toContain('<a rel="next" href="/city/berlin/3/">Next</a>');
    expect(html).toContain('Page 2 of 3');
    expect((await render(Pagination, { current: 1, total: 1, hrefFor: () => '/', labels })).trim()).toBe('');
    const first = await render(Pagination, { current: 1, total: 2, hrefFor: () => '/x/', labels });
    expect(first).not.toContain('rel="prev"');
  });
  it('AgeNotice is an open dialog that closes without JavaScript and offers a way out', async () => {
    const html = await render(AgeNotice, { text: 'This site lists adult creators.', confirm: 'I am 18 or older', leave: 'Leave' });
    expect(html).toContain('<dialog class="age" id="age" open aria-labelledby="age-text">');
    expect(html).toContain('<form method="dialog">');
    expect(html).toContain('value="yes">I am 18 or older</button>');
    expect(html).toMatch(/<a [^>]*rel="nofollow noreferrer">Leave<\/a>/);
  });
  it('Footer carries the legal links, the disclaimer and the copyright line', async () => {
    const html = await render(Footer, { navLabel: 'Legal', links: [{ href: '/privacy/', label: 'Privacy' }], disclaimer: 'Not affiliated with any platform.', copyright: '© 2026 Operator LLC' });
    expect(html).toContain('<nav aria-label="Legal">');
    expect(html).toContain('<a href="/privacy/">Privacy</a>');
    expect(html).toContain('Not affiliated with any platform.');
    expect(html).toContain('© 2026 Operator LLC');
  });
});

describe('Base.astro', () => {
  it('wraps head, header, main slot, footer and the age gate before the content', async () => {
    const html = await render(
      Base,
      {
        lang: 'de',
        head: headProps,
        skipLabel: 'Skip to content',
        header: { siteName: 'Kostenlose Models', homeHref: '/de/', navLabel: 'Main', nav: [{ href: '/de/neu/', label: 'Neu' }] },
        footer: { navLabel: 'Legal', links: [{ href: '/de/impressum/', label: 'Impressum' }], disclaimer: 'Keine Verbindung.', copyright: '© 2026 Operator LLC' },
        age: { text: 'Nur für Erwachsene.', confirm: 'Ich bin 18+', leave: 'Verlassen' },
      },
      { default: '<h1>Hallo</h1><p>Inhalt</p>' },
    );
    expect(html).toContain('<html lang="de">');
    expect(html.indexOf('<head>')).toBeLessThan(html.indexOf('<title>'));
    expect(html).toContain('<main id="main">');
    expect(html).toContain('<h1>Hallo</h1>');
    expect(html.indexOf('class="age"')).toBeLessThan(html.indexOf('<main'));
    expect(html).toContain('href="#main"');
    expect(html).toContain('Impressum');
    const page = extractPage(html, 'index.html', 'https://x.test/de');
    expect(page.bodyText).toBe('Hallo Inhalt');
    expect(page.images).toEqual([]);
  });
});
