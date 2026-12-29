// Every user-facing string of the English locale (docs/01: no hardcoded text anywhere else).
// Tone (prompts/10): plain, factual, second person; trustworthiness over enthusiasm. Prose functions may return HTML;
// FAQ answers are plain text. Hub prose picks an opener deterministically per page key so no two hubs read alike.
import { pickVariant } from '@directory/data/copy/index.ts';
import type { Faq, SiteCopy } from '@directory/core/site/types.ts';

const lower = (s: string): string => (s === s.toUpperCase() ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const n = (count: number, one: string, many = `${one}s`): string => `${count} ${count === 1 ? one : many}`;
const pick = <T>(variants: T[], key: string): T => pickVariant(variants, key, 'hub');

/** One sentence per category, used by the category and combo hubs and their FAQs. */
const CATEGORY_NOTES: Record<string, string> = {
  blonde: 'Blonde creators, from natural light blonde to platinum.',
  brunette: 'Brunette creators, the largest hair-colour group in most cities.',
  redhead: 'Redheads, natural and dyed alike.',
  curvy: 'Curvy creators who build their content around that shape.',
  petite: 'Petite creators with small frames.',
  fit: 'Fit creators for whom training and fitness are part of the content.',
  tattooed: 'Tattooed creators, from a few small pieces to full sleeves.',
  alt: 'Alternative-style creators: dyed hair, piercings and subculture looks.',
  goth: 'Goth and dark-aesthetic creators.',
  milf: 'MILF creators, mature accounts that use the label themselves.',
  latina: 'Latina creators, by heritage or by the style of the account.',
  asian: 'Asian creators.',
  ebony: 'Ebony creators.',
  cosplay: 'Cosplay creators, with anime and game characters at the core of the feed.',
  gamer: 'Gamer creators who stream or post about games alongside the main feed.',
  'girl-next-door': 'Girl-next-door accounts: a natural, everyday style with little staging.',
  feet: 'Creators whose content focuses on feet.',
  couples: 'Couples posting together, both partners verified adults.',
  bbw: 'BBW creators who chose the category for themselves.',
  fetish: 'Fetish-themed creators; the specifics are always on the official page.',
  natural: 'Natural-look creators, without heavy editing or cosmetic work.',
  glamour: 'Glamour creators with studio-quality photography.',
};
const note = (id: string, label: string): string => CATEGORY_NOTES[id] ?? `${label} creators, as tagged from the public feed.`;

export const copy: SiteCopy = {
  siteName: 'Free OnlyFans Creators',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  footerNavLabel: 'Legal and information pages',
  crumbsLabel: 'Breadcrumb',
  homeLabel: 'Home',
  nav: { free: 'Free pages', trials: 'Free trials', new: 'New', best: 'Best', magazine: 'Magazine' },
  disclaimer:
    'This is an independent directory that collects links to creators’ own official pages. It is not affiliated with, endorsed by or connected to OnlyFans, its operator, or any other platform; platform names are used descriptively only. No content is hosted or republished here. For adults aged 18 and over only.',
  copyright: (year, org) => `© ${year} ${org}`,
  age: {
    text: 'This site lists adult creators. Continue only if you are 18 or older and this kind of content is legal where you live.',
    confirm: 'I am 18 or older',
  },
  linkLabels: { free: 'Free page', trial: 'Free trial', vip: 'VIP page' },
  platform: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'Other platform' },
  activity: { online: 'Online at the last check', recent: 'Recently active', unknown: 'Unknown' },
  cardAlt: (name, handle, city) => (city ? `${name} (@${handle}), creator from ${city}` : `${name} (@${handle})`),
  mainAlt: (name, handle) => `Profile photo of ${name} (@${handle})`,
  monthYear: (iso) => new Date(iso).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  descriptionPad: 'Every link is checked by hand and nothing is hosted here.',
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
  rows: { platform: 'Platform', city: 'City', country: 'Country', languages: 'Languages', tags: 'Categories', activity: 'Activity', firstSeen: 'Listed since', lastVerified: 'Last verified' },
  removal: { text: 'Are you the creator on this page and want it taken down? Listings are removed on request, permanently, and never re-added.', label: 'Request removal' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'OnlyFans Finder',
    lead: (s) => `${s.count} verified creators across ${n(s.cities, 'city', 'cities')} and ${n(s.categories, 'category', 'categories')}, with every link checked by hand.`,
    intro: (s) => [
      `This is a directory of ${s.count} verified creators, sorted by city, category and language, with a page for each one that lists what we could confirm: location, languages, content style, the exact links that were live at the last check, and six similar accounts. We do not host any content. When you find someone, the button takes you to the creator’s own official page, and everything from there on happens there, on their terms.`,
      `${s.freeCount} of the ${s.count} listed accounts have a free page, ${s.trialCount} offer a free trial, and the rest are VIP-only. The most common categories right now are ${s.topTags.length ? list(s.topTags.map(lower)) : 'mixed'}. The index rebuilds every day and links are rechecked on a rolling schedule, so a dead link here is a bug we want to hear about, not something you should expect.`,
    ],
    sections: (s) => [
      {
        heading: 'Why the platform’s own search is not enough',
        html: [
          '<p>The platform’s search works on usernames. If you do not already know exactly who you are looking for, it will not find them for you, and it cannot filter by city, language or content style at all. Every other directory that fills that gap tends to be cluttered, ad-heavy and months out of date. This one does the narrow job well: it sorts verified creators by city and category, says up front whether an account has a free page, a trial or a paid subscription, and sends you to the official page without anything in between.</p>',
        ],
      },
      {
        heading: 'How we choose who is listed',
        html: [
          `<ul><li>Only accounts that passed adult verification at the source are listed, and the source of that verification is recorded on every profile.</li><li>Every link is opened by hand when a creator is added, then rechecked on a rolling schedule.</li><li>City and language come from the creator’s own public details. Where an account only states a country, we record the country and leave the city blank rather than guess.</li><li>Categories come from a fixed list of ${s.categories}, applied by us after looking at the public feed, so the same word means the same thing on every profile.</li><li>Incomplete profiles can be listed, but only complete ones are offered to search engines.</li><li>The full method is on the <a href="${s.hrefs.method}">how we verify</a> page.</li></ul>`,
        ],
      },
      {
        heading: 'No leaks, ever',
        html: [
          '<p>There is no leaked, downloaded or reposted content on this site and there never will be. We store one non-explicit profile image per creator, bikini-level at most, and nothing else. What you want to see is on the creator’s official page, behind their own paywall, on their terms. If a creator does not want to be listed here, one request removes the page permanently.</p>',
        ],
      },
      {
        heading: 'Free page, free trial or VIP?',
        html: [
          `<p>A <a href="${s.hrefs.free}">free page</a> costs nothing to follow and shows the regular feed, usually with extra pay-per-view content on top. A <a href="${s.hrefs.trials}">free trial</a> is time-limited access to a full, otherwise paid page: when it ends you decide whether to stay. A VIP page is a plain paid subscription with no free tier. Every card carries a label for the types an account offers, the <a href="${s.hrefs.new}">new</a> hub shows the latest additions, and the <a href="${s.hrefs.best}">best</a> ranking collects the most complete and most recently verified profiles.</p>`,
        ],
      },
    ],
    faq: (s) => [
      { q: 'Is this site free to use?', a: 'Yes. Browsing costs nothing, there is no account to create and no data to hand over. Any payment happens on the creator’s own official page, only if you decide to subscribe there.' },
      { q: 'How many OnlyFans creators are listed?', a: `${s.count} verified creators from ${s.cities} cities right now. The number changes daily because the index is rebuilt from fresh data every day.` },
      { q: 'How do you verify that a creator is real and over 18?', a: 'Every listing comes from a source that recorded adult verification for the account, and that source is shown on the profile. Links are opened by hand when a creator is added and rechecked on a schedule; each profile shows when it was last checked.' },
      { q: 'Do you host any photos or videos?', a: 'No. One non-explicit profile image per creator, nothing else. Everything else lives on the official page. Leaked content is not listed here and never will be.' },
      { q: 'What is the difference between a free page and a free trial?', a: 'A free page is a permanent, no-cost follow with paid extras on top. A free trial is time-limited access to a full paid page, which usually converts to a paid subscription when it ends unless you cancel.' },
      { q: 'Can a creator have their page removed?', a: 'Yes, at any time. The removal page explains how; removals are permanent and the account is never re-added, even if it reappears in a source.' },
    ],
  },

  // --- city hub ----------------------------------------------------------------------------------
  city: {
    h1: (c) => `OnlyFans ${c.label}`,
    lead: (s) => `${s.count} verified creators ${s.city.locative}, with free pages, trials and VIP links checked by hand.`,
    prose: (s) => {
      const c = s.city;
      const tags = s.topTags.length ? list(s.topTags.map(lower)) : 'mixed';
      const openers = [
        `${n(s.count, 'verified creator')} ${c.locative} are listed on this page, each one an account that passed adult verification and whose links we opened by hand. The ${c.adjective} list is sorted by activity: accounts that were online or had posted recently at the last check come first, followed by the profiles with the most complete details.`,
        `If you are looking for ${c.adjective} creators, this is the shortest route: ${s.count} verified profiles, all based ${c.locative} according to their own public details. The order is not random. It follows activity at the last check and then how complete each profile is, so the first row is the freshest set of accounts.`,
        `This page lists ${n(s.count, 'creator')} ${c.locative}. The location comes from each creator’s own public details and is rechecked whenever the record is verified; nothing is inferred. The list is sorted by activity first and profile completeness second, so the accounts most likely to be worth your time sit at the top.`,
      ];
      return [
        pick(openers, c.slug),
        `The most common categories among ${c.adjective} profiles are ${tags}. ${s.freeCount} of them have a free page, ${s.trialCount} offer a time-limited free trial, and the rest are VIP-only; each card carries a label for the link types the account offers, so you do not have to click through to find out.${s.combos.length ? ` ${list(s.combos)} ${s.combos.length === 1 ? 'has' : 'have'} enough ${c.adjective} creators for a dedicated page, linked below.` : ''}`,
        `If the account you want is not ${c.locative}, every other city page is built the same way, and the <a href="${s.hrefs.free}">free pages</a> and <a href="${s.hrefs.trials}">free trials</a> hubs list every creator in the index by link type. The list is rebuilt daily; what we check and how is on the <a href="${s.hrefs.method}">how we verify</a> page, and the most complete profiles overall are in the <a href="${s.hrefs.best}">best</a> ranking.`,
      ];
    },
    faq: (s) => [
      { q: `How many OnlyFans creators are there ${s.city.locative}?`, a: `${s.count} verified profiles are on the ${s.city.adjective} list right now. The number changes with every rebuild, which happens daily.` },
      { q: `Are the ${s.city.adjective} profiles free?`, a: `${s.freeCount} have a free page and ${s.trialCount} offer a free trial; the rest are paid VIP pages. The labels on each card show which is which.` },
      { q: `How do you know a creator is really ${s.city.locative}?`, a: 'The city comes from the creator’s own public details and is rechecked at every verification. Nothing is guessed: if an account only states a country, only the country is shown.' },
    ],
  },

  // --- category hub ------------------------------------------------------------------------------
  category: {
    h1: (c) => `${c.label} OnlyFans Creators`,
    lead: (s) => `${s.count} verified ${lower(s.category.label)} creators in one list, with free page and trial links.`,
    prose: (s) => {
      const c = s.category;
      const cities = s.topCities.length ? list(s.topCities) : 'several cities';
      const openers = [
        `${note(c.id, c.label)} ${n(s.count, 'verified creator')} carry this tag. The label is assigned by us after looking at the public feed, not taken from the creator’s own hashtags, so ${lower(c.label)} means the same thing on every profile here.`,
        `There are ${n(s.count, 'creator')} in the ${lower(c.label)} category right now. ${note(c.id, c.label)} Tagging is editorial: we look at the public feed and choose from a fixed list, which keeps category pages consistent from one profile to the next.`,
        `${n(s.count, 'verified ' + lower(c.label) + ' creator')} are listed on this page. ${note(c.id, c.label)} Tags come from a short, maintained vocabulary; an account usually carries between two and four, and each one links to its own category page.`,
      ];
      return [
        pick(openers, c.slug),
        `Most ${lower(c.label)} profiles are in ${cities}. ${s.freeCount} have a free page, ${s.trialCount} offer a free trial, and the rest are VIP-only. The list is sorted by activity at the last check and then by how complete each profile is, so the first row is the freshest and most fully described set of accounts.${s.combos.length ? ` Where enough ${lower(c.label)} creators share a city there is a dedicated page: ${list(s.combos)}.` : ''}`,
        `If this category is close to what you want but not quite it, the other categories below are built the same way. The <a href="${s.hrefs.free}">free pages</a> and <a href="${s.hrefs.trials}">free trials</a> hubs list every creator by link type, the <a href="${s.hrefs.best}">best</a> ranking collects the most complete and recently verified profiles, and the <a href="${s.hrefs.method}">how we verify</a> page explains how tags and links are checked.`,
      ];
    },
    faq: (s) => [
      { q: `What does the ${lower(s.category.label)} category mean here?`, a: `${note(s.category.id, s.category.label)} The tag is assigned by us from the public feed; a creator’s own hashtags do not count.` },
      { q: `How many ${lower(s.category.label)} creators are listed?`, a: `${s.count} right now. The number changes with the daily rebuild as profiles are added or their tags change.` },
      { q: 'Do any of them have a free page?', a: `${s.freeCount} have a free page and ${s.trialCount} offer a free trial. The labels on each card show what each account offers.` },
    ],
  },

  // --- combo ---------------------------------------------------------------------------------------
  combo: {
    h1: (s) => `${s.category.label} OnlyFans Creators in ${s.city.label}`,
    lead: (s) => `${s.count} verified ${lower(s.category.label)} creators ${s.city.locative}.`,
    prose: (s) => {
      const c = s.category;
      const openers = [
        `This page is the overlap of the <a href="${s.hrefs.category}">${lower(c.label)} category</a> and the <a href="${s.hrefs.city}">${s.city.label} list</a>: ${n(s.count, 'creator')} based ${s.city.locative} who carry this tag. A page like this only exists when enough profiles qualify; combinations are never generated empty.`,
        `${n(s.count, 'verified ' + lower(c.label) + ' creator')} are listed ${s.city.locative}. The page sits at the intersection of the <a href="${s.hrefs.city}">${s.city.label} list</a> and the <a href="${s.hrefs.category}">${lower(c.label)} category</a>, and it exists only because there are genuinely enough profiles here for a page of its own.`,
        `${s.count} ${lower(c.label)} creators ${s.city.locative}: that is how many profiles match both the <a href="${s.hrefs.category}">${lower(c.label)}</a> tag and the <a href="${s.hrefs.city}">${s.city.label}</a> location at the same time. Both parent pages can be browsed on their own if this intersection is too narrow.`,
      ];
      return [
        pick(openers, `${c.slug}/${s.city.slug}`),
        `${note(c.id, c.label)} ${s.freeCount} of the accounts here have a free page, ${s.trialCount} offer a free trial, and the rest are VIP-only. The order follows activity at the last check and then profile completeness, and every button leads to the creator’s official page; nothing is hosted on this site.`,
        `The list is rebuilt daily from fresh data, so a creator whose tag or city changes moves in or out of this page automatically. The <a href="${s.hrefs.method}">how we verify</a> page explains the checks, the <a href="${s.hrefs.free}">free pages</a> hub lists every free account in the index, and the <a href="${s.hrefs.best}">best</a> ranking shows the most complete profiles overall.`,
      ];
    },
    faq: (s) => [
      { q: `How many ${lower(s.category.label)} creators are there ${s.city.locative}?`, a: `${s.count} verified profiles match both conditions right now. If the count drops below the threshold the page stays up but is withdrawn from search engines.` },
      { q: 'Why is there no page like this for every city and category?', a: 'A combined page is only built where enough verified creators exist for it. Empty pages, or pages with two or three profiles, are not created at all.' },
    ],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'Free OnlyFans Accounts',
    lead: (s) => `${s.count} verified creators with a free page, every link checked by hand.`,
    prose: (s) => [
      `This page lists every creator in the index who has a free OnlyFans page: ${n(s.count, 'verified profile')} right now. A free page means that following costs nothing and the regular feed is visible straight away. It is the sensible place to start if you do not yet know whom you want to support, because you can see the style, the posting rhythm and whether the creator replies to messages without paying anything at all.`,
      `It helps to understand what a free page actually is. The feed is free, but most creators also send individually priced pay-per-view content, and some direct messages are paid too. None of it is compulsory: if you only follow, you spend nothing. The disappointment people run into is expecting a free page to be the same as a paid subscription. It is not. The full content of a paid page is not visible on the free one, and it was never meant to be.`,
      `How is that different from a free trial? A <a href="${s.hrefs.trials}">free trial</a> is time-limited access to a full page that is otherwise paid. During the trial you see everything a paying subscriber sees, but when it ends the subscription usually converts to a paid one unless you cancel first. A free page, by contrast, is permanent and never turns into a paid subscription on its own. The two types carry separate labels on every card so you never have to guess.`,
      `The list is sorted by activity: accounts that were online or had posted recently at the last check come first, then the profiles with the most complete details, then the newest additions. The most common categories among creators with a free page are ${s.topTags.length ? list(s.topTags.map(lower)) : 'mixed'}${s.topCities.length ? `, and most of them are based in ${list(s.topCities.slice(0, 3))}` : ''}. Use the city and category hubs below to narrow the list down.`,
      `Every link on this page goes to the creator’s own official page and is marked as a sponsored, no-follow link so that the relationship is transparent to you and to search engines. Links are opened by hand when a creator is added and rechecked on a rolling schedule; if a free page disappears or becomes paid, it drops off this list at the next rebuild. If you still find a dead link, the contact page in the footer is the fastest way to tell us, and it is fixed at the next build.`,
      `What you will not find here: leaked content, downloaded images, or paid material offered “for free”. This site is an index, not a host, and that is in the creators’ interest too: the free page is their own tool for showing what they do before anyone pays. How we choose and check listings is written up on the <a href="${s.hrefs.method}">how we verify</a> page, and the most complete, most recently verified profiles overall are collected in the <a href="${s.hrefs.best}">best</a> ranking.`,
    ],
    faq: (s) => [
      { q: 'What is a free OnlyFans page?', a: 'A page that costs nothing to follow and shows the regular feed immediately. The creator may offer separately priced extras, but nothing is compulsory.' },
      { q: 'Do I really not have to pay for anything?', a: 'Not for following. Some posts and messages may be individually priced; the platform always shows the price before you pay for one.' },
      { q: 'How many creators have a free page?', a: `${s.count} verified profiles are on this list right now. The number changes daily because the index is rebuilt with every update.` },
      { q: 'What is the difference between a free page and a free trial?', a: 'A free page is permanent and never converts to a paid subscription. A trial is time-limited access to a paid page and usually becomes paid when it ends unless you cancel.' },
    ],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'OnlyFans Free Trials',
    lead: (s) => `${s.count} active free trial links from verified creators, checked by hand.`,
    prose: (s) => [
      `This list collects the creators who currently offer a free trial: ${n(s.count, 'verified profile')} right now. A trial is a feature of the platform itself. The creator generates a link that lets you into the full, otherwise paid page for a fixed period without paying. During that period you see exactly what a paying subscriber sees, which makes a trial the most honest way to decide whether a subscription is worth it before spending anything.`,
      `Trials are the most volatile link type in the index, because creators limit them: a link may only work for a set number of people or until a set date. That is why this list is rechecked more often than anything else and expired links are removed at the next rebuild. If you still land on an expired trial, the creator’s profile page usually has a free page or a VIP link that gets you to the same account.`,
      `The one rule that matters: check what happens when the trial ends. A trial normally converts into a paid subscription automatically unless you cancel before the end date. That is not a trick, the platform shows it up front, but it is easy to forget. Note the end date, and if you do not want to stay, cancel in your settings; after cancelling you still keep access until the trial runs out.`,
      `The list is sorted by activity, with accounts that were active at the last check first. The most common categories among creators offering a trial are ${s.topTags.length ? list(s.topTags.map(lower)) : 'mixed'}${s.topCities.length ? `, and most trials come from ${list(s.topCities.slice(0, 3))}` : ''}. Narrow the list by city or category using the hubs below, or see every free account in the index on the <a href="${s.hrefs.free}">free pages</a> hub.`,
      `What should you look at during a trial? The same things you would judge a paid page on: how much the creator posts and how regularly, whether messages get answered, and how much of the content is extra pay-per-view rather than included in the subscription. That is what the trial is for: deciding on evidence instead of a profile picture. Every link here goes to the creator’s official page and this site hosts no content at all.`,
      `If you are a creator and your trial link has expired or changed, the contact page in the footer is the way to tell us; it is updated at the next rebuild. What we check and how is described on the <a href="${s.hrefs.method}">how we verify</a> page, and the most complete, most recently verified profiles overall are collected in the <a href="${s.hrefs.best}">best</a> ranking.`,
    ],
    faq: (s) => [
      { q: 'What is an OnlyFans free trial?', a: 'Time-limited, no-cost access to a creator’s full, otherwise paid page. During the trial you see everything a paying subscriber sees.' },
      { q: 'What happens when the trial ends?', a: 'It usually converts to a paid subscription automatically unless you cancel before the end date. After cancelling you keep access until the trial expires.' },
      { q: 'Why does a trial link not work?', a: 'Creators can limit a link to a number of people or a date. Expired links are removed at the next rebuild; until then the creator’s profile usually offers another way in.' },
      { q: 'How many creators offer a trial right now?', a: `${s.count} verified profiles. The number moves often because trials are short-lived by design.` },
    ],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'New OnlyFans Creators',
    lead: (s) => `The ${s.count} newest profiles in the index, added between ${s.from} and ${s.to}.`,
    prose: (s) => [
      `This page shows the creators most recently added to the index, newest first. ${n(s.count, 'profile')} are listed, added between ${s.from} and ${s.to}. A profile is added when it appears in a source, passes adult verification there, and has links we could open by hand; it appears here on the same day the index is rebuilt.`,
      `New profiles are often less complete than older ones, because some creators add their city or languages later. That is fine: the profile is reachable from here regardless, and as the details fill in it joins the city and category pages automatically. The most common categories among recent additions are ${s.topTags.length ? list(s.topTags.map(lower)) : 'mixed'}.`,
      `${s.freeCount} of the new creators have a free page and ${s.trialCount} offer a free trial. If you are looking for an older profile, the city and category lists below are complete, and the most fully described, most recently verified profiles are in the <a href="${s.hrefs.best}">best</a> ranking. How we choose and check listings is on the <a href="${s.hrefs.method}">how we verify</a> page.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Best OnlyFans Creators',
    note: (s) => `This ranking is a data-quality and freshness sort, not a judgement of the people on it: it scores how complete a profile is, how recently the account was active, how recently it was verified, and how long it has been listed. The exact method is on the <a href="${s.hrefs.method}">how we verify</a> page.`,
    lead: (s) => `The ${s.shown} most complete and most recently verified profiles in the index, recalculated every day.`,
    prose: (s) => [
      `The ranking is built from four measurable things with fixed weights: profile completeness (40%), activity at the last check (30%), how recently the account was verified (20%) and how long it has been in the index (10%). Ties are broken by the record ID so the order does not shuffle from one day to the next for no reason. The calculation is mechanical and transparent: the same data always produces the same list.`,
      `What the ranking does not measure: content quality, price, or the person behind the account. This site has no way to judge those and does not try. What the ranking is good for is showing whose profile is complete, fresh and active, which is where you are least likely to hit stale details or a dead link. Judging the creator is your job, on their official page.`,
      `The current top ${s.shown} ${s.cities.length ? `comes from ${list(s.cities)}` : 'spans several cities'}${s.categories.length ? `, and the most common categories in it are ${list(s.categories.map(lower))}` : ''}. ${s.freeCount} of the ranked creators have a free page and ${s.trialCount} offer a trial. The list is recalculated daily; if a profile’s position changes, this page changes with it, so what you see is today’s state.`,
      `Only profiles that count as complete for search engines can enter the ranking: a verified account, an image, at least one official link and enough real detail to describe. Incomplete profiles are not being punished; there is simply nothing to rank them on, and they join automatically as their details fill in. Every free account is on the <a href="${s.hrefs.free}">free pages</a> hub and every trial on the <a href="${s.hrefs.trials}">free trials</a> hub.`,
    ],
    faq: (s) => [
      { q: 'How is the best creators ranking calculated?', a: 'Profile completeness (40%), activity at the last check (30%), verification recency (20%) and time in the index (10%). It does not measure content quality or price.' },
      { q: 'How often does the ranking update?', a: 'Every day, when the index is rebuilt. If a profile’s position changes, the page changes with it.' },
      { q: 'How many creators are ranked?', a: `Up to 30; ${s.shown} right now. Only complete, verified profiles can enter the list.` },
    ],
  },

  // --- magazine --------------------------------------------------------------------------------------
  magazine: {
    h1: 'Magazine',
    intro: [
      'The magazine answers the questions a profile page cannot: how to find a creator when you only know a first name, what a free page and a free trial actually get you, why the platform’s search keeps failing, and what your bank statement and your household will see if you subscribe. The articles are written by us, from experience; they are not translations and not advertising.',
      'Every article connects to one of the directory’s lists and is linked from it. If your question is not answered, the contact page in the footer is open; questions that keep coming back turn into new articles. The magazine grows monthly, and older pieces are updated when the platform changes how something works.',
    ],
  },

  notFound: {
    title: 'Page not found',
    h1: 'This page does not exist',
    description: 'The page you asked for does not exist or has been removed. Use the home page, the city list or the category list to continue browsing.',
    body: '<p>The address you asked for does not exist, was mistyped, or belonged to a profile that was removed on request. The menu at the top leads to the free pages, free trials, new profiles and the best ranking; the home page lists every city and category.</p>',
  },
};

export type { Faq };
