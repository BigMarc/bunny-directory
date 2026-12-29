// Every user-facing string of the English locale (docs/01: no hardcoded text anywhere else).
// Tone: plain, factual, second person. Only what the entry or a linked source shows; every platform statement carries its
// source (sources.ts). Prose functions may return HTML, and an entry that starts with a block tag is rendered as it is;
// FAQ answers are plain text. Hub prose picks an opener deterministically per page key so no two hubs read alike.
import { pickVariant } from '@directory/data/copy/index.ts';
import type { Creator } from '@directory/data/types.ts';
import type { SiteCopy } from '@directory/core/site/types.ts';
import { CANCEL_TABLE, fanslyHelp, h, onlyfansHelp, src } from './sources.ts';

const lower = (s: string): string => (s === s.toUpperCase() || s === 'Asian' || s === 'Latina' ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const n = (count: number, one: string, many = `${one}s`): string => `${count} ${count === 1 ? one : many}`;
const day = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const paidOnly = (s: { count: number; freeCount: number; trialCount: number }): string => `${s.freeCount} of them ${s.freeCount === 1 ? 'has' : 'have'} a free page and ${s.trialCount} ${s.trialCount === 1 ? 'has' : 'have'} a free trial link that was opened in the last 30 days.`;
const pick = <T>(variants: T[], key: string): T => pickVariant(variants, key, 'hub');

/** One sentence per category, used by the category and combo hubs and their FAQs. */
const CATEGORY_NOTES: Record<string, string> = {
  blonde: 'Blonde creators, from natural light blonde to platinum.',
  brunette: 'Brunette creators, from light brown to black hair.',
  redhead: 'Redheads, natural and dyed alike.',
  curvy: 'Curvy creators who build their content around that shape.',
  petite: 'Petite creators with small frames.',
  fit: 'Fit creators for whom training and fitness are part of the content.',
  tattooed: 'Tattooed creators, from a few small pieces to full sleeves.',
  alt: 'Alternative-style creators: dyed hair, piercings and subculture looks.',
  goth: 'Goth and dark-aesthetic creators.',
  milf: 'MILF creators, mature accounts.',
  latina: 'Latina creators, by heritage or by the style of the account.',
  asian: 'Asian creators.',
  ebony: 'Ebony creators.',
  cosplay: 'Cosplay creators, with anime and game characters at the core of the feed.',
  gamer: 'Gamer creators who stream or post about games alongside the main feed.',
  'girl-next-door': 'Girl-next-door accounts: a natural, everyday style with little staging.',
  feet: 'Creators whose content focuses on feet.',
  couples: 'Couples who post together.',
  bbw: 'BBW creators.',
  fetish: 'Fetish-themed creators; the details are on the official page.',
  natural: 'Natural-look creators, without heavy editing or cosmetic work.',
  glamour: 'Glamour creators with studio-quality photography.',
};
const note = (id: string, label: string): string => CATEGORY_NOTES[id] ?? `${label} creators.`;

export const copy: SiteCopy = {
  siteName: 'Free OnlyFans Creators',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  footerNavLabel: 'Legal and information pages',
  crumbsLabel: 'Breadcrumb',
  homeLabel: 'Home',
  nav: { free: 'Free pages', trials: 'Free trials', new: 'New', best: 'Best', magazine: 'Magazine' },
  disclaimer:
    'This directory collects links to creators’ own official pages. It is not affiliated with, endorsed by or connected to OnlyFans, its operator, or any other platform; platform names only describe where an account is. No content is hosted or republished here. For adults aged 18 and over only.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'This site lists adult creators. Continue only if you are 18 or older and this kind of content is legal where you live.',
    confirm: 'I am 18 or older',
    leave: 'Leave',
  },
  linkLabels: { free: 'Free page', trial: 'Free trial', vip: 'Paid page' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Other platform' },
  activity: { online: 'Online', recent: 'Recently active', unknown: 'Unknown' },
  cardAlt: (name, handle, city) => (city ? `${name} (@${handle}), creator from ${city}` : `${name} (@${handle})`),
  mainAlt: (name, handle) => `Profile photo of ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Links go to the official pages, and no content is hosted here.',
  cardMeta: (c: Creator) => `${copy.platform[c.platform]}${c.links_checked ? ` · Links checked ${day(c.links_checked)}` : ''}`,
  pager: { nav: 'Pages', prev: 'Previous page', next: 'Next page', current: (page, total) => `Page ${page} of ${total}` },
  headings: {
    creators: 'Creators',
    combosInCity: (c) => `Categories in ${c.label}`,
    combosInCategory: (c) => `${c.label} creators by city`,
    otherCities: 'Other cities',
    otherCategories: 'Other categories',
    cities: 'Cities',
    categories: 'Categories',
    faq: 'Frequently asked questions',
    related: 'Related creators',
    socials: 'Social profiles',
    data: 'Account details',
    ranked: 'The ranking',
    articles: 'Articles',
    newest: 'Newest profiles',
  },
  rows: { platform: 'Platform', city: 'City', country: 'Country', languages: 'Languages', tags: 'Categories', activity: 'Activity', firstSeen: 'Listed since', lastVerified: 'Entry last changed', linksChecked: 'Links last opened' },
  removal: { text: 'Are you the creator on this page and want it taken down? We remove it on request and do not add it again.', label: 'Request removal' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'Free OnlyFans: what is free, and what is not',
    lead: (s) => `An OnlyFans page can be free to follow, but “free” rarely means everything. Here is what you get for nothing, ${s.count ? 'what still costs money, and which creators offer it.' : 'and what still costs money.'}`,
    intro: (s) => [
      'There are two ways to see an OnlyFans page without paying a monthly price. A free page has no monthly price at all. A free trial opens a paid page for a limited time. On both, single posts and messages can still have their own price, so check the amount on the button before you press it.',
      s.count
        ? `This directory lists ${n(s.count, 'creator')} who agreed to be here. ${paidOnly(s)} Every button leads to the creator’s own official page.`
        : 'This directory lists only creators who agreed to be here. Nobody is listed at the moment, so this page explains how free pages and trials work. The lists fill up as creators agree.',
    ],
    sections: (s) => [
      {
        heading: 'Free page, free trial or paid page?',
        html: [
          `<div class="table-wrap" tabindex="0" role="region" aria-label="Free page, free trial and paid page compared"><table>
<caption>The three kinds of page you can meet</caption>
<thead><tr><th scope="col">Type</th><th scope="col">Monthly price</th><th scope="col">What can still cost money</th><th scope="col">What to check first</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="${s.hrefs.free}">Free page</a></th><td>None</td><td>Locked posts, paid messages, tips</td><td>The price on a locked post before you open it</td></tr>
<tr><th scope="row"><a href="${s.hrefs.trials}">Free trial</a></th><td>None while the trial runs</td><td>Locked posts, paid messages, tips, and the monthly price if the page renews</td><td>The end date and the Auto-Renew switch</td></tr>
<tr><th scope="row">Paid page</th><td>Set by the creator</td><td>Locked posts, paid messages, tips</td><td>The price and the renewal date</td></tr>
</tbody></table></div>`,
        ],
      },
      {
        heading: 'What a paid page costs',
        html: [
          `<p>Creators set the monthly price themselves, between $4.99 and $50${onlyfansHelp('196/217/218')}. A paid private message can cost between $3 and $100${onlyfansHelp('196/217/220')}. All prices are charged in US dollars, so a bank in another country may add a currency fee${onlyfansHelp('258/272/275')}.</p>`,
          `<p>A subscription renews on its own at the current price, unless you switch off Auto-Renew on the creator’s account${onlyfansHelp('258/263/265')}. After you switch it off, you keep access until the paid period ends${onlyfansHelp('258/263/267')}.</p>`,
        ],
      },
      {
        heading: 'What you need before you can follow anyone',
        html: [
          `<p>OnlyFans asks for a confirmed email address and a valid payment card before you can subscribe, and for extra steps in some places${onlyfansHelp('258/263/265')}. You must be 18 or older${src('OnlyFans terms', 'https://onlyfans.com/terms')}. There is no official app. You can add the website to your home screen instead${onlyfansHelp('179/180/182')}, so an “OnlyFans app” in a store or behind a link is not from the platform.</p>`,
        ],
      },
      {
        heading: 'What “free OnlyFans” should never mean',
        html: [
          `<p>Sites that promise paid content for nothing usually want your card number, your login or a download. We do not link to leaked content, and we do not host any. The <a href="${h('safety-for-fans')}">safety guide</a> shows how to spot a fake “free” site and what to do if you already paid.</p>`,
        ],
      },
      {
        heading: 'Who is listed here',
        html: [
          `<ul><li>Only creators who agreed to a listing.</li><li>A city or a photo only when the creator allowed it.</li><li>A trial link only if it was opened in the last 30 days.</li><li>The fullest entries come first, then the newest.</li></ul><p>We do not check anyone’s ID ourselves. OnlyFans asks creators for an ID document and photos before they can earn there${src('OnlyFans terms', 'https://onlyfans.com/terms')}. <a href="${s.hrefs.method}">How we verify</a> says what we check and what we do not. If you are a creator, see <a href="${h('creators')}">how a listing works</a>.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Is OnlyFans free?', a: 'Some pages are. Each creator decides whether to charge a monthly price. On a page without one, following costs nothing, but locked posts and paid messages still have a price.' },
      { q: 'Can I see paid content for free?', a: 'Only when the creator offers it, for example with a free trial. A site that offers paid content without the creator is selling stolen material or trying to get your data.' },
      { q: 'Is this site free to use?', a: 'Yes. There is no account and nothing to pay here. If you subscribe to someone, you pay on the platform.' },
      { q: 'How many creators are listed?', a: s.count ? `${n(s.count, 'creator')} right now. The number changes when creators join or ask to be removed.` : 'None at the moment. We only list creators who agreed, and the list is still empty.' },
      { q: 'Can a creator be removed?', a: 'Yes. The removal page says what to send. We remove the page within 7 days and do not add it again.' },
    ],
  },

  // --- city hub ----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${n(s.count, 'creator')} ${s.city.locative}, with their free pages, trials and paid pages.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'mixed';
      const openers = [
        `This page lists ${n(s.count, 'creator')} ${c.locative}. The city is shown because each of them agreed to show it. Entries with the most details come first, and newer entries come before older ones.`,
        `If you are looking for ${c.adjective} creators, you will find ${s.count} here. Each of them allowed us to show the city. The order follows how complete an entry is, then how new it is.`,
        `${n(s.count, 'creator')} ${c.locative} ${s.count === 1 ? 'is' : 'are'} on this list. The city comes from the entry and is only public with the creator’s permission. The fullest entries are at the top, followed by the newest.`,
      ];
      return [
        pick(openers, c.slug),
        `${paidOnly(s)} The labels on each card show which kind of page you will open. The most common categories here are ${tags}.${s.combos.length ? ` ${list(s.combos)} ${s.combos.length === 1 ? 'has' : 'have'} a separate page for this city, linked below.` : ''}`,
        `A city is as exact as this site gets. We never show a district, an address or a map, and a creator can have the city hidden at any time. Creators who did not agree to show a city are still on the <a href="${s.hrefs.free}">free pages</a> or <a href="${s.hrefs.trials}">free trials</a> list, without a place.`,
        `A free page has no monthly price, and a trial ends. Before you subscribe, look at the price on the button and at the renewal date. The <a href="${s.hrefs.trials}">free trials</a> page explains how to stop a renewal on three platforms, and <a href="${s.hrefs.method}">how we verify</a> explains what is checked on an entry.`,
      ];
    },
    faq: (s) => [
      { q: `How many OnlyFans creators are there ${s.city.locative}?`, a: `We list ${s.count}. That is not everyone: only creators who agreed to a listing and to showing their city are on this page.` },
      { q: `Do the ${s.city.adjective} creators have free pages?`, a: `${s.freeCount} of ${s.count} have a free page and ${s.trialCount} have a free trial link that was opened in the last 30 days.` },
      { q: `How do you know a creator is really ${s.city.locative}?`, a: 'We do not check it on site. The city comes from the creator’s entry, and we only show it with permission.' },
    ],
  },

  // --- category hub ------------------------------------------------------------------------------
  category: {
    h1: (c) => `${c.label} OnlyFans Creators`,
    lead: (s) => `${n(s.count, `${lower(s.category.label)} creator`)}, with their free pages, trials and paid pages.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `${note(c.id, c.label)} ${n(s.count, 'creator')} in this directory ${s.count === 1 ? 'has' : 'have'} this label. An entry can have more than one, so the same person may also be on other category pages.`,
        `There ${s.count === 1 ? 'is' : 'are'} ${n(s.count, 'creator')} in the ${lower(c.label)} category. ${note(c.id, c.label)} We use one fixed list of 22 labels, so a word means the same thing on every page.`,
        `This page shows ${n(s.count, `${lower(c.label)} creator`)}. ${note(c.id, c.label)} The label comes with the entry and is matched to our fixed list of 22 categories.`,
      ];
      return [
        pick(openers, c.slug),
        `${paidOnly(s)} The fullest entries come first, then the newest ones.${s.topCities.length ? ` Where creators allowed us to show a city, the most common ${s.topCities.length === 1 ? 'one is' : 'ones are'} ${list(s.topCities.slice(0, 3))}.` : ''}${s.combos.length ? ` There is a separate ${lower(c.label)} page for ${list(s.combos)}.` : ''}`,
        `A category tells you about the style of an account, not about its price or how often it posts. To judge that, open the free page if there is one. The <a href="${s.hrefs.free}">free pages</a> list has every creator without a monthly price, and the <a href="${s.hrefs.trials}">free trials</a> page explains what happens when a trial ends.`,
        `If you are on this page as a creator and the label is wrong, write to us. We change it, or remove the entry if you prefer. <a href="${s.hrefs.method}">How we verify</a> explains where the labels come from.`,
      ];
    },
    faq: (s) => [
      { q: `What does ${lower(s.category.label)} mean here?`, a: `${note(s.category.id, s.category.label)} It is one of 22 fixed labels, and an entry can have several.` },
      { q: `How many ${lower(s.category.label)} creators are listed?`, a: `${s.count} right now. Only creators who agreed to a listing are counted.` },
      { q: 'Do any of them have a free page?', a: `${s.freeCount} of ${s.count} have a free page and ${s.trialCount} have a free trial link that was opened in the last 30 days.` },
    ],
  },

  // --- combo ---------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `${s.category.label} OnlyFans Creators in ${s.city.label}`,
    lead: (s) => `${n(s.count, `${lower(s.category.label)} creator`)} ${s.city.locative}, with their free pages, trials and paid pages.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `This page shows who is both in the <a href="${s.hrefs.category}">${lower(c.label)} category</a> and on the <a href="${s.hrefs.city}">${s.city.label} list</a>. That is ${n(s.count, 'creator')} at the moment.`,
        `${n(s.count, `${lower(c.label)} creator`)} ${s.city.locative} ${s.count === 1 ? 'is' : 'are'} listed. You can go back to the whole <a href="${s.hrefs.city}">${s.city.label} list</a> or to every creator in the <a href="${s.hrefs.category}">${lower(c.label)} category</a> if this is too narrow.`,
        `Looking for ${lower(c.label)} creators ${s.city.locative}? ${s.count} match both. The two wider lists are the <a href="${s.hrefs.category}">${lower(c.label)} category</a> and the <a href="${s.hrefs.city}">${s.city.label} page</a>.`,
      ];
      return [
        pick(openers, `${c.slug}/${s.city.slug}`),
        `${note(c.id, c.label)} ${paidOnly(s)} The fullest entries come first, then the newest. Every button opens the creator’s own official page.`,
        'We only build a page like this when at least 10 creators match. The city is shown because each creator on this page allowed it, and it is never more exact than the city itself. If a creator changes their mind, the city goes and they leave this page.',
        `Look at the price on the button before you subscribe, and at the renewal date afterwards. The <a href="${s.hrefs.free}">free pages</a> list shows every creator without a monthly price. <a href="${s.hrefs.method}">How we verify</a> explains what is checked on an entry and what is not.`,
      ];
    },
    faq: (s) => [
      { q: `How many ${lower(s.category.label)} creators are there ${s.city.locative}?`, a: `We list ${s.count}. Only creators who agreed to a listing and to showing their city are counted.` },
      { q: 'Why is there no page like this for every city and category?', a: 'We build one only when at least 10 creators match. A page with two or three entries would not help you.' },
    ],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'Free OnlyFans Accounts',
    lead: (s) => (s.count ? `${n(s.count, 'creator')} with a free page: no monthly price to follow. Some posts and messages on it can still cost money.` : 'A free OnlyFans account has no monthly price to follow. Some posts and messages on it can still cost money.'),
    prose: (s) => [
      `${s.count ? `This list has ${n(s.count, 'creator')} with a free page.` : 'Nobody is on this list yet, because we only show creators who agreed.'} Below is what you get on a free page, what still costs money, and what to look at before you follow someone.`,
      '<h2>What do you get on a free page?</h2>',
      '<p>You can follow the creator without a monthly price and see the posts they leave open. How much that is depends on the creator. Some use the page as their main feed. Others use it as a preview for a second page with a price. The profile text usually says which one it is, so read it first.</p>',
      '<p>A free page is good for one thing: finding out whether you like someone’s style before you spend anything. Look at how often they post, whether the open posts say something about the paid ones, and whether they answer in the comments.</p>',
      '<h2>What still costs money?</h2>',
      `<ul><li><strong>Locked posts.</strong> The creator sets a price for a single post. You see the price before you open it.</li><li><strong>Paid messages.</strong> A private message can carry a price between $3 and $100${onlyfansHelp('196/217/220')}. If you follow many free pages, your inbox can fill up with them.</li><li><strong>Tips.</strong> These are always your choice.</li><li><strong>A second page.</strong> A creator with a free page can also run a paid one. A monthly price there is between $4.99 and $50${onlyfansHelp('196/217/218')}.</li></ul>`,
      `<p>All prices are in US dollars. If your card is in another currency, your bank may add a fee${onlyfansHelp('258/272/275')}.</p>`,
      '<h2>Do you need a payment card for a free page?</h2>',
      `<p>Plan for it. OnlyFans lists a confirmed email address and a valid payment card as what you need to subscribe, and some places ask for more steps${onlyfansHelp('258/263/265')}. The help page does not make an exception for free pages. A card on file also means that a locked post is one click away, so read the button before you press it.</p>`,
      '<p>If you want a fixed limit, use a card with a small balance or set a spending limit at your bank. Then a hasty click cannot cost more than you planned.</p>',
      `<h2>Free page or free trial?</h2>`,
      `<p>A free page has no end date. A <a href="${s.hrefs.trials}">free trial</a> opens a paid page for a limited time, and you have to check what happens when it ends. If you never want to think about a renewal date, choose the free page. If you want to know what the paid page is like, a trial shows you more.</p>`,
      `<p>Creators set their own price, so a free page can become a paid one. Look at your subscriptions once a month and switch off Auto-Renew wherever you do not want to pay. This is where you find it:</p>`,
      CANCEL_TABLE,
      '<h2>Are there free pages on Fansly?</h2>',
      `<p>This list also takes creators from other platforms, and the card says which one you will open. We did not confirm how Fansly describes free pages, so we make no claim about it. What we can confirm is that a Fansly subscription renews by default until you switch that off${fanslyHelp('12314286-what-is-auto-renew')}, and that the length is shown at the checkout${fanslyHelp('12314425-how-long-does-a-subscription-last')}.</p>`,
      '<h2>How to pick a free page that is worth your time</h2>',
      '<ol><li>Read the profile text. A good one says what is free and what is not.</li><li>Look at the date of the last post. A page that has been quiet for months is not going to surprise you.</li><li>Check that the name and handle match the creator’s other profiles. Copycat accounts use a similar handle.</li><li>Open one locked post only when you know what it is. A clear description is a good sign, a vague one is not.</li><li>Stop following when the paid messages annoy you. Nothing is lost, because you paid nothing.</li></ol>',
      `<h2>How this list is made</h2>`,
      `<p>Only creators who agreed are listed. The fullest entries come first, then the newest. The date on a card is the day the links were last opened. A page can change from free to paid after that day, so the price on the platform is the one that counts.${s.topTags.length ? ` The most common categories on this list are ${list(s.topTags.map(lower))}.` : ''} <a href="${s.hrefs.method}">How we verify</a> has the details.</p>`,
      `<p>You will not find leaked or copied content here. If a site offers a creator’s paid posts for nothing, close it. The <a href="${h('safety-for-fans')}">safety guide</a> explains what these sites are after.</p>`,
    ],
    faq: (s) => [
      { q: 'What is a free OnlyFans account?', a: 'A page the creator offers without a monthly price. You can follow it and see the open posts. Locked posts and paid messages still cost money.' },
      { q: 'Does a free page turn into a paid one?', a: 'A creator can change the price of a page. Check your subscriptions from time to time and switch off the renewal where you do not want to pay.' },
      { q: 'How many creators here have a free page?', a: s.count ? `${s.count} right now. Only creators who agreed to a listing are counted.` : 'None at the moment. We only list creators who agreed, and nobody with a free page is listed yet.' },
      { q: 'Is a free page the same as leaked content?', a: 'No. A free page is run by the creator. Leaked content is taken from the creator without permission, and we do not link to it.' },
    ],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'OnlyFans Free Trial: How It Works',
    lead: () => 'A free trial opens a paid page for a limited time without the monthly price. Before you accept one, find out when it ends and what happens on that day.',
    prose: (s) => [
      `${s.count ? `${n(s.count, 'creator')} on this list ${s.count === 1 ? 'has' : 'have'} a trial link that was opened in the last 30 days.` : 'No trial link on this site was opened in the last 30 days, so the list is empty today.'} Older links are hidden, because a trial can end at any time. The rest of this page explains what a trial covers, what it does not, and how to avoid a charge you did not want.`,
      '<h2>What is a free trial on OnlyFans?</h2>',
      '<p>It is an offer from one creator for one page. The creator hands out a link, and the link opens a page that normally has a monthly price. For the time of the trial you see what the subscription includes.</p>',
      '<p>We know of no trial for “all of OnlyFans”, so be careful with a site or an app that offers one. A real trial link opens the creator’s page on the platform itself, and you log in there and nowhere else.</p>',
      '<h2>Free trial, free page and paid page compared</h2>',
      `<div class="table-wrap" tabindex="0" role="region" aria-label="Free trial, free page and paid page compared"><table>
<caption>What each kind of page means for your wallet</caption>
<thead><tr><th scope="col">Question</th><th scope="col">Free trial</th><th scope="col">Free page</th><th scope="col">Paid page</th></tr></thead>
<tbody>
<tr><th scope="row">Monthly price</th><td>None while the trial runs</td><td>None</td><td>$4.99 to $50${onlyfansHelp('196/217/218')}</td></tr>
<tr><th scope="row">Does it end?</th><td>Yes, on a fixed date</td><td>No fixed end</td><td>Each paid period ends, then it renews${onlyfansHelp('258/263/265')}</td></tr>
<tr><th scope="row">Locked posts and paid messages</th><td>Cost extra</td><td>Cost extra</td><td>Cost extra</td></tr>
<tr><th scope="row">Main risk</th><td>You forget the end date</td><td>Many paid messages</td><td>You forget the renewal date</td></tr>
<tr><th scope="row">Good for</th><td>Judging a paid page before you pay</td><td>Following without a date in mind</td><td>Someone you already know you like</td></tr>
</tbody></table></div>`,
      '<h2>What to check before you accept a trial</h2>',
      `<p>The UK’s competition authority gives simple advice for free trials of any kind: ask whether payment details are needed and why, how much you will be charged and when, and what you must do to stop the payment and by which day${src('CMA', 'https://competitionandmarkets.blog.gov.uk/2020/05/13/how-free-is-this-trial-tips-for-avoiding-unexpected-charges/')}. For a creator’s page, that means:</p>`,
      `<ol><li><strong>Read the offer on the page.</strong> The length of the trial should be next to the button. Take a screenshot, so you have the date and the price later.</li><li><strong>Look at the normal price.</strong> That is the amount you risk if you forget the end date.</li><li><strong>Look for the Auto-Renew switch.</strong> On OnlyFans, a subscription renews at the current price unless you switch it off on the creator’s account${onlyfansHelp('258/263/265')}.</li><li><strong>Set a reminder.</strong> Put it two days before the end, not on the last day.</li><li><strong>Check the address.</strong> The page must be on the platform’s own site. If the link asks for your card somewhere else, close it.</li></ol>`,
      '<h2>What a trial does not cover</h2>',
      `<p>The trial is about the monthly price only. Locked posts still have their own price. A paid message costs between $3 and $100${onlyfansHelp('196/217/220')}, trial or not. Tips are extra as well. Use the trial to see how much of the page is included and how much is sold on top. If nearly every post is locked, the monthly price will not change that.</p>`,
      '<h2>How to stop a renewal</h2>',
      '<p>Switch the renewal off as soon as you know that you do not want to stay. These are the steps for a normal subscription on three platforms:</p>',
      CANCEL_TABLE,
      '<p>These steps describe subscriptions. The platforms can treat a trial differently, for example what happens to your access after you cancel. Read the text next to the button before you rely on it.</p>',
      '<h2>What we could not confirm</h2>',
      '<p>We do not state how long a trial can be, how many people can use one link, or whether you can get money back after a trial on each platform. We have not confirmed these rules yet, so we leave them out instead of guessing. The offer on the creator’s page and the help pages of the platform are the right place to look.</p>',
      '<h2>Is there a free trial on Fansly?</h2>',
      `<p>We have not confirmed Fansly’s rules for trials. For a normal subscription, Fansly shows the length at the checkout, renews it until you cancel, and shows the end date on your Subscriptions page${fanslyHelp('12314425-how-long-does-a-subscription-last')}. If you accept an offer there, look at that date first.</p>`,
      '<h2>What to do if you were charged</h2>',
      `<ol><li><strong>Look at the date and the amount.</strong> A charge on the renewal date at the normal price is most likely the subscription itself. A different amount can be a post, a message or a currency fee${onlyfansHelp('258/272/275')}.</li><li><strong>Switch off the renewal now.</strong> That stops the next payment.</li><li><strong>Write to the platform.</strong> Use its support page, and say what you were charged and why you think it is wrong.</li><li><strong>Talk to your bank or card issuer if that does not help</strong>${src('CMA', 'https://competitionandmarkets.blog.gov.uk/2020/05/13/how-free-is-this-trial-tips-for-avoiding-unexpected-charges/')}. In England, you can tell your card issuer to stop a future payment until the end of the business day before it is due${src('Citizens Advice', 'https://www.citizensadvice.org.uk/debt-and-money/banking/stopping-a-future-payment-on-your-debit-or-credit-card/')}. You may still owe the money if you agreed to it.</li></ol>`,
      '<h2>Why does a trial link not work?</h2>',
      '<p>The most likely reason is that the offer is over, or that the link was meant for a small group. You may also have opened it while logged out, or already have a subscription to that page. If the link opens the page but shows a price, there is no trial for you at that moment, and pressing the button means paying.</p>',
      '<h2>How links get on this list</h2>',
      `<p>We list only creators who agreed, and we show a trial link only if it was opened in the last 30 days. The date is on the card. A link can still stop working a day later, so the page you land on always counts more than our label. If you see a dead link, tell us on the <a href="${h('contact')}">contact page</a>. For pages without any end date, see the <a href="${s.hrefs.free}">free pages</a> list. For fake offers, read the <a href="${h('safety-for-fans')}">safety guide</a>.</p>`,
    ],
    faq: (s) => [
      { q: 'What is an OnlyFans free trial?', a: 'An offer from a creator that opens a paid page for a limited time without the monthly price. Locked posts and paid messages still cost money.' },
      { q: 'Can I get a free trial for every creator?', a: 'No. Each creator decides whether to offer one.' },
      { q: 'Why did a trial disappear from this list?', a: 'We hide a trial link when it was not opened in the last 30 days, or when the creator takes it back.' },
      { q: 'How many trials are listed?', a: s.count ? `${s.count} right now, all from creators who agreed to a listing.` : 'None at the moment.' },
    ],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'New OnlyFans Creators',
    lead: (s) => (s.count ? `The ${n(s.count, 'newest entry', 'newest entries')} in this directory, added between ${s.from} and ${s.to}.` : 'The newest entries in this directory. Nobody is listed yet.'),
    prose: (s) => [
      s.count
        ? `“New” means new in this directory, not new on the platform. The most recent entry comes first. ${paidOnly(s)}`
        : 'We only list creators who agreed to it, and nobody has been added yet. New entries will appear here first, with the most recent one at the top.',
      `A new entry can be short, because a creator may add a city, a photo or more links later, or not at all. That says nothing about the page behind it. ${s.topTags.length ? `The most common categories among the new entries are ${list(s.topTags.map(lower))}. ` : ''}Look at the label on the card to see whether a page is free, has a trial or has a monthly price.`,
      `For all creators without a monthly price, see the <a href="${s.hrefs.free}">free pages</a>. If you are thinking about a trial, read <a href="${s.hrefs.trials}">how a free trial works</a> first, mainly the part about the end date. <a href="${s.hrefs.method}">How we verify</a> explains what we look at before we add someone. If you are a creator and want to be listed, the <a href="${h('creators')}">page for creators</a> says how it works, and it costs nothing.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Best OnlyFans Creators',
    note: (s) => `This is a ranking of entries, not of people. It shows whose details are the most complete and up to date. It says nothing about looks, content or price. The method is on the <a href="${s.hrefs.method}">how we verify</a> page.`,
    lead: (s) => (s.shown ? `The ${n(s.shown, 'most complete entry', 'most complete entries')} in this directory, sorted by a fixed formula.` : 'The most complete entries in this directory, sorted by a fixed formula. Nobody is listed yet.'),
    prose: (s) => [
      'How complete an entry is counts the most: a photo, a name, working links, a city, categories, a description and social profiles. After that comes how recently the entry changed, and then how long it has been listed. The same details always give the same place.',
      s.shown
        ? `${paidOnly({ ...s, count: s.shown })}${s.categories.length ? ` The most common categories in the ranking are ${list(s.categories.slice(0, 3).map(lower))}.` : ''} A creator who prefers not to show a city or a photo gets fewer points for it. That is a limit of the formula, not a judgement.`
        : 'The ranking is empty because no creator has agreed to a listing yet.',
      'We do not rate content, because we cannot do that fairly. Taste is personal, and we have not subscribed to every page. Use this list to find entries with enough details to decide, then look at the official page yourself.',
      `If you do not want to pay at all, start with the <a href="${s.hrefs.free}">free pages</a>. If you want to look at a paid page first, read <a href="${s.hrefs.trials}">how free trials work</a>. The <a href="${s.hrefs.new}">newest entries</a> have their own page.`,
    ],
    faq: (s) => [
      { q: 'How is this ranking made?', a: 'By a fixed formula: how complete the entry is counts the most, then how recently it changed, then how long it has been listed.' },
      { q: 'Does the ranking rate the content?', a: 'No. It only looks at the details of the entry. We do not rate looks, content or price.' },
      { q: 'How many creators are ranked?', a: `Up to 30, and ${s.shown} right now. Only entries with enough details can be ranked.` },
    ],
  },

  // --- magazine --------------------------------------------------------------------------------------
  magazine: {
    h1: 'Magazine',
    intro: [
      'Two questions come up again and again: why the search on OnlyFans finds nothing, and who can see that you subscribed. Each article answers one of them, with a link to the source behind every statement about a platform.',
      `For everything about prices, see <a href="${h('free-onlyfans')}">free pages</a> and <a href="${h('free-trials')}">free trials</a>. For fake sites and blackmail, see the <a href="${h('safety-for-fans')}">safety guide</a>. If something in an article is wrong or out of date, write to us and we correct it within 7 days.`,
    ],
  },

  notFound: {
    title: 'Page not found',
    h1: 'This page does not exist',
    description: 'This page does not exist or was removed. Go to the home page, the free pages or the free trials to continue browsing.',
    body: `<p>The address has a typo, or the page was removed, for example because a creator asked us to. You can go to the <a href="${h('')}">home page</a>, the <a href="${h('free-onlyfans')}">free pages</a> or the <a href="${h('free-trials')}">free trials</a>.</p>`,
  },
};
