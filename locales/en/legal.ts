// Legal and trust pages (prompts/10 §Legal, docs/00 §C8). Authored HTML, ≥150 words each (gate 10), linked from every footer.
// Hub hrefs are the EN slugs under the locale root (the host root, docs/06 §A). Only SITE_URL and CONTACT_EMAIL are read from env.
import type { StaticPage } from '@directory/core/site/types.ts';
import { slugs } from './slugs.ts';

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const email = process.env.CONTACT_EMAIL?.trim();
const contact = email ? `<a href="mailto:${email}">${email}</a>` : `the address on the <a href="${h('contact')}">contact page</a>`;
const contactLine = email ? `<p>Email: <a href="mailto:${email}">${email}</a>.</p>` : '<p>The contact address for this edition has not been published yet; it is added before the site is promoted to the public.</p>';

export const statics: StaticPage[] = [
  {
    slug: slugs.method,
    title: 'How We Verify Creators',
    footerLabel: 'How we verify',
    h1: 'How we verify',
    description: 'How creators enter this index: adult verification at the source, links opened by hand, a fixed category list, and a daily rebuild.',
    body: `
<p>Every listing on this site passes the same checks before it is rendered, and the checks are enforced in the build, not by convention. If a record fails one, the page is not generated. This page describes them in plain terms.</p>
<h2>Adult verification</h2>
<p>A creator is listed only if the source that supplied the record confirmed the account belongs to an adult and recorded how. That source is stored on the record and shown in the account details. A record without it is never rendered on any page or in any list, and there is no override.</p>
<h2>Links</h2>
<p>Each link is opened by hand when a creator is added. Links are then rechecked on a rolling schedule; a link that stops resolving is dropped at the next rebuild. Every outbound link goes to the creator’s own official page, opens in a new tab, and is marked as sponsored and no-follow.</p>
<h2>Location, languages and categories</h2>
<p>City and country come from the creator’s own public details. If only a country is stated, only the country is recorded. Languages are recorded separately and never inferred from location. Categories come from a fixed list of 22 labels applied by us after looking at the public feed; a creator’s own hashtags are not used.</p>
<h2>Completeness and search engines</h2>
<p>Each profile gets a completeness score from what it contains: an image, a name and handle, at least one link, a city, tags, a bio, socials and an activity signal. Profiles below the threshold are still reachable from lists but are withdrawn from search engines until the details fill in. The same rule applies to city and category pages: a page below its minimum number of complete profiles stays up but is not offered for indexing, and a category-by-city page is only generated when enough profiles qualify.</p>
<h2>The best ranking</h2>
<p>The <a href="${h(slugs.best)}">best</a> page sorts complete profiles by completeness (40%), activity at the last check (30%), how recently the account was verified (20%) and how long it has been listed (10%), with ties broken by record ID. It measures data quality and freshness, nothing else.</p>
<h2>Rebuilds and removals</h2>
<p>The index is rebuilt every day from fresh data. A creator who asks to be removed is taken down permanently and never re-added; see the <a href="${h(slugs.removal)}">removal</a> page. The <a href="${h('update-policy')}">update policy</a> describes the cadence in detail.</p>`,
  },
  {
    slug: 'update-policy',
    title: 'Update Policy',
    footerLabel: 'Update policy',
    h1: 'Update policy',
    description: 'How often the index is rebuilt, when links are rechecked, what a profile’s last-verified date means, and how errors get corrected.',
    body: `
<p>This site is an index of live accounts, so freshness is part of the product. This page states the cadence we hold ourselves to.</p>
<h2>Daily rebuild</h2>
<p>The whole site is regenerated every day from the latest data. New creators appear the same day they pass verification, and profiles whose details changed are re-rendered. A rebuild with no data changes leaves every page’s modified date untouched, so the dates you see reflect real changes, not the clock.</p>
<h2>Link checks</h2>
<p>Every link is opened by hand when a creator is added and rechecked on a rolling schedule afterwards. Free-trial links are the most volatile and are checked most often; expired trials are removed at the next rebuild. Each profile shows the month of its last full check under “last verified”.</p>
<h2>What “last verified” means</h2>
<p>It is the date of the most recent check of the whole record: links, location, languages, categories and activity. Activity is recorded as a signal at that date, not as a live indicator, because creators post on their own schedule.</p>
<h2>Corrections</h2>
<p>If you find a dead link, a wrong city or a wrong category, tell us through the <a href="${h('contact')}">contact page</a>. Corrections are applied at the next rebuild. If you are the creator and want changes to your own listing, the same route works; if you want the listing gone, use the <a href="${h(slugs.removal)}">removal page</a> and it is taken down permanently.</p>
<h2>Magazine articles</h2>
<p>Articles in the <a href="${h(slugs.magazine)}">magazine</a> are reviewed when the platform changes how a feature works, and each one shows its last-updated date. The <a href="${h(slugs.method)}">how we verify</a> page describes the checks that the rebuild enforces.</p>`,
  },
  {
    slug: slugs.removal,
    title: 'Removal Requests',
    footerLabel: 'Removal',
    h1: 'Remove a listing',
    description: 'How a creator has their page removed from this directory: what to send, how we confirm it is you, and what permanent removal means.',
    body: `
<p>If you are a creator listed here and do not want to be, we remove your page. Removal is permanent: the account is added to a suppression list keyed by platform and handle, and it is never rendered again, even if it reappears in a data source later.</p>
<h2>What to send</h2>
<p>Write to ${contact} with the handle of the account and, so we can confirm the request comes from you, either a message from the account itself or a link to a post or bio line on the account that mentions the request. We do not need your legal name and we do not store the message beyond acting on it.</p>
<h2>What happens next</h2>
<ol>
<li>The handle is added to the suppression list.</li>
<li>At the next daily rebuild the page is removed and the URL returns a “gone” status, which tells search engines to drop it.</li>
<li>The account is removed from every list, sitemap and related-creators block in every language edition of the site.</li>
</ol>
<p>The whole process normally completes within one rebuild cycle, that is within a day of the request being confirmed.</p>
<h2>Corrections instead of removal</h2>
<p>If the details on your page are wrong, or you would rather keep the page and change the links, say so and we correct the record instead. The <a href="${h('update-policy')}">update policy</a> explains how quickly changes appear, and the <a href="${h(slugs.method)}">how we verify</a> page explains what each field is based on.</p>
<h2>Content that is not yours</h2>
<p>This site hosts no content beyond one non-explicit profile image per creator. If you believe an image or a listing infringes your rights, the <a href="${h('dmca')}">DMCA page</a> describes the takedown process.</p>`,
  },
  {
    slug: 'dmca',
    title: 'DMCA and Takedown Notices',
    footerLabel: 'DMCA',
    h1: 'DMCA and takedown notices',
    description: 'How to send a copyright takedown notice for this site, what it must contain, and how quickly we act on it.',
    body: `
<p>This site is a directory. It does not host videos, does not host galleries, and does not republish content from any platform. The only media on the site is one non-explicit profile image per listed creator, taken from the source that supplied the record. Even so, we act on valid takedown notices for anything that appears here.</p>
<h2>Sending a notice</h2>
<p>Send notices to ${contact}. A valid notice includes:</p>
<ul>
<li>identification of the work you say is infringed;</li>
<li>the exact URL on this site where it appears;</li>
<li>your contact details;</li>
<li>a statement that you have a good-faith belief the use is not authorised by the rights holder, their agent or the law;</li>
<li>a statement, under penalty of perjury, that the information is accurate and that you are the rights holder or authorised to act for them;</li>
<li>your physical or electronic signature.</li>
</ul>
<h2>What we do</h2>
<p>On receipt of a complete notice the material is removed at the next rebuild, which happens daily, and usually sooner. If the notice concerns a creator’s profile image, the image is removed and the profile is withdrawn from search engines until a replacement is supplied by the source. Counter-notices are handled in the same way, through the same address.</p>
<h2>Creators</h2>
<p>If you are the creator and the issue is the listing itself rather than an image, the <a href="${h(slugs.removal)}">removal page</a> is the faster route: it removes the page permanently without a formal notice. Questions about how records are built are answered on the <a href="${h(slugs.method)}">how we verify</a> page.</p>`,
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    footerLabel: 'Privacy',
    h1: 'Privacy policy',
    description: 'What this site collects about visitors: no cookies, no third-party scripts, no accounts, and no tracking of clicks to creator pages.',
    body: `
<p>The short version: this site sets no cookies, loads no third-party scripts, has no accounts and does not track which creator pages you click through to. Here is the longer version.</p>
<h2>What we collect</h2>
<p>Pages are static files served from a web server. The server keeps standard access logs (time, requested path, IP address, browser identifier) for security and capacity purposes; they are rotated and not used to build profiles of visitors. There is no analytics script from any third party. If we add usage statistics later, they will be self-hosted, cookie-free and aggregate only, and this page will say so.</p>
<h2>Cookies</h2>
<p>None are set on any page. The 18+ notice is a plain part of the page and does not store your answer. See the <a href="${h('cookies')}">cookie page</a>.</p>
<h2>Outbound links</h2>
<p>Every creator link goes directly to the official page. We do not route clicks through a redirect and do not record them. What happens on the destination site is governed by that site’s own policies.</p>
<h2>Contact and removal requests</h2>
<p>If you write to us, we keep the message for as long as it takes to act on it and to keep a record that a removal was requested. Removal requests result in a hashed identifier of the account being stored permanently so the listing cannot come back; the hash cannot be reversed into the handle.</p>
<h2>Creators’ data</h2>
<p>Listings are built from public profile details supplied by the data source: name, handle, city, country, languages, categories, links and one profile image. No private information is collected or shown. A creator can have the listing removed at any time through the <a href="${h(slugs.removal)}">removal page</a>.</p>
<h2>Your rights</h2>
<p>Under the GDPR and similar laws you can ask what we hold about you and ask for it to be deleted. Use the <a href="${h('contact')}">contact page</a>; we answer within the statutory period.</p>`,
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    footerLabel: 'Terms',
    h1: 'Terms of use',
    description: 'The terms for using this directory: 18+ only, no affiliation with any platform, no hosted content, and no warranty on outbound links.',
    body: `
<p>By using this site you agree to the following. They are short because the site does little.</p>
<h2>Age</h2>
<p>The site lists adult creators and is for adults only. You may use it only if you are 18 or older and if viewing this kind of material is legal where you are. If either is not true, leave.</p>
<h2>What the site is</h2>
<p>An independent directory of links to creators’ own official pages. It is not affiliated with, endorsed by or connected to OnlyFans, its operator, or any other platform. Platform names appear only to describe where an account is hosted. No content from any platform is hosted or republished here.</p>
<h2>Outbound links</h2>
<p>Links lead to third-party sites we do not control. We check that links resolve when a creator is listed and on a rolling schedule afterwards, but we make no promise that a page is still live, still free, or still offering a trial at the moment you click. Any subscription, payment or agreement you enter into on a destination site is between you and that site.</p>
<h2>Accuracy</h2>
<p>Listings are built from public details supplied by data sources and checked as described on the <a href="${h(slugs.method)}">how we verify</a> page. They may be out of date between checks. If you find an error, use the <a href="${h('contact')}">contact page</a>.</p>
<h2>Acceptable use</h2>
<p>Do not scrape the site at a rate that affects its availability, do not republish the listings as your own, and do not use the site to harass or locate anyone. City information is present for search purposes only and is never more precise than the creator’s own public details.</p>
<h2>Changes</h2>
<p>These terms may change when the site changes. The date at the bottom of the page moves when they do.</p>`,
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    footerLabel: 'Cookies',
    h1: 'Cookies',
    description: 'This site sets no cookies and loads no third-party scripts, which is why there is no consent banner. What that means and how to check it yourself.',
    body: `
<p>This site does not set cookies. Not for analytics, not for advertising, not for the 18+ notice, not for remembering filters. That is why there is no consent banner: there is nothing to consent to.</p>
<h2>How to check</h2>
<p>Open your browser’s developer tools, go to the storage or application panel, and look at the cookies for this domain after loading a few pages. The list is empty. Local storage and session storage are empty too.</p>
<h2>Third-party scripts</h2>
<p>None are loaded. No Google Analytics, no advertising tags, no social-media embeds, no web fonts from external hosts. The pages consist of HTML, one stylesheet and images served from our own storage. This is deliberate: it keeps pages fast and keeps your browsing between you and your browser.</p>
<h2>Outbound links</h2>
<p>When you click through to a creator’s official page, you leave this site and the destination’s own cookie and privacy rules apply. We do not add tracking parameters to those links and we do not record the click.</p>
<h2>If this changes</h2>
<p>If we ever add usage statistics, they will be self-hosted, aggregate and cookie-free, and both this page and the <a href="${h('privacy')}">privacy policy</a> will be updated before the change goes live.</p>`,
  },
  {
    slug: 'contact',
    title: 'Contact',
    footerLabel: 'Contact',
    h1: 'Contact',
    description: 'How to reach the people who run this directory: corrections, dead links, removal requests, takedown notices, and general questions.',
    body: `
<p>There is one address for everything, and a real person reads it.</p>
${contactLine}
<h2>What to write about</h2>
<ul>
<li><strong>Dead or wrong links.</strong> Give the profile URL and what is wrong; it is corrected at the next daily rebuild.</li>
<li><strong>Wrong details.</strong> City, language or category errors, with the profile URL. See the <a href="${h('update-policy')}">update policy</a> for how fast changes appear.</li>
<li><strong>Removal.</strong> If you are the creator and want your page gone, the <a href="${h(slugs.removal)}">removal page</a> explains what to send so we can confirm it is you. Removal is permanent.</li>
<li><strong>Copyright.</strong> Takedown notices follow the process on the <a href="${h('dmca')}">DMCA page</a>.</li>
<li><strong>Privacy.</strong> Requests under the GDPR or similar laws, as described in the <a href="${h('privacy')}">privacy policy</a>.</li>
<li><strong>Questions about the site.</strong> Anything the <a href="${h(slugs.method)}">how we verify</a> page does not answer.</li>
</ul>
<h2>What not to expect</h2>
<p>We do not forward messages to creators, do not sell listings or placement, and do not accept payment to move a profile up any list. The <a href="${h(slugs.best)}">best</a> ranking is calculated from data quality and freshness only; there is no way to buy a position on it.</p>
<h2>Response times</h2>
<p>Corrections and removals are usually done within one rebuild cycle, that is within a day. Legal requests are answered within the statutory period. Everything else, within a few working days.</p>`,
  },
];
