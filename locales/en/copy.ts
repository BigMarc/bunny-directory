// Every user-facing string of the English locale (docs/01: no hardcoded text anywhere else).
// Tone: plain, factual, second person. Only what the entry or a linked source shows; every platform statement carries its
// source (sources.ts). Prose functions may return HTML, and an entry that starts with a block tag is rendered as it is;
// FAQ answers are plain text.
import type { Creator } from '@directory/data/types.ts';
import type { HubSlots, SiteCopy } from '@directory/core/site/types.ts';
import { G, hub } from './guide-kit.ts';
import { editorialNote, fanslyHelp, fanvueHelp, h, onlyfansTerms, trialAdvice } from './sources.ts';

const lower = (s: string): string => (s === s.toUpperCase() || s === 'Asian' || s === 'Latina' ? s : s.toLowerCase());
const list = (items: string[]): string => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);
const n = (count: number, one: string, many = `${one}s`): string => `${count} ${count === 1 ? one : many}`;
const day = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const offers = ({ count, freeCount, trialCount, bothCount }: HubSlots): string => {
  const totals = `This list has ${n(freeCount, 'free page')} and ${n(trialCount, 'trial link')}.`;
  if (bothCount === undefined) return totals;
  if (bothCount && bothCount === count) return 'Every entry lists both a free page and a trial link.';
  const paidOnly = count - freeCount - trialCount + bothCount;
  if (paidOnly === count) return 'Only paid pages are listed here. We can’t confirm a free option.';
  const overlap = bothCount ? ` ${bothCount} ${bothCount === 1 ? 'entry has' : 'entries have'} both.` : '';
  return totals + overlap + (paidOnly ? ` Only a paid page is listed for ${n(paidOnly, 'creator')}.` : '');
};
const cardMeta = (c: Creator) => `${copy.platform[c.platform]} · ${c.links_checked ? `Links checked ${day(c.links_checked)}` : 'Link check date unknown'}`;
const listingHelp = `<p>See <a href="${h('how-we-verify')}">how we verify entries</a> and <a href="${h('update-policy')}">what the dates mean</a>. You can <a href="${h('contact')}">report a wrong link</a> or <a href="${h('removal')}">request removal</a>.</p>`;
// Compare the same two posts for one billing period. Use whole US dollars throughout.
const post = 6;
const subscription = 10;
const bar = (total: number) => Math.round((100 * total) / (subscription + 2 * post)); // share of the highest total in the table
const costs = `<div class="table-wrap"><table class="costs">
<caption>Two posts at $${post} each, or a $${subscription} subscription plus any posts it leaves locked. Example in US dollars before taxes or fees.</caption>
<thead><tr><th scope="col">Posts included with subscription</th><th scope="col">Free page total</th><th scope="col">Paid page total</th></tr></thead>
<tbody>${[0, 1, 2].map((included) => `<tr><th scope="row">${included} of 2</th><td style="--v:${bar(2 * post)}">$${2 * post}</td><td style="--v:${bar(subscription + (2 - included) * post)}">$${subscription + (2 - included) * post}</td></tr>`).join('')}</tbody>
</table></div>`;

export const copy: SiteCopy = {
  siteName: 'Free OnlyFans Creators',
  toc: 'On this page',
  socialImage: '/social.png',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  footerNavLabel: 'Legal and information pages',
  crumbsLabel: 'Breadcrumb',
  homeLabel: 'Home',
  nav: { free: 'Free pages', trials: 'Free trials', new: 'New', best: 'Best', magazine: 'Magazine' },
  disclaimer:
    'This directory collects links to creators’ own official pages. It is not affiliated with, endorsed by or connected to OnlyFans, its operator, or any other platform; platform names only describe where an account is. We do not host creators’ posts or videos. For adults aged 18 and over only.',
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
  relationship: process.env.CREATOR_RELATIONSHIP?.trim(),
  preview: 'Preview only. Creator entries, listing dates and counts are examples. Creator links are disabled.',
  offerHelp: `<a href="${h('free-onlyfans')}">Compare free and paid access</a> · <a href="${h('free-trials')}#check-offer">Check trial terms</a> · <a href="${h('contact')}">Report a link</a>`,
  listDate: (iso) => `List built ${day(iso)}. Offers can change.`,
  linkDate: (iso) => iso ? day(iso) : 'Unknown',
  accessSummary: (c) => {
    const labels = (['free', 'trial', 'vip'] as const).filter((key) => c.links[key]).map((key) => copy.linkLabels[key].toLowerCase());
    const access = c.links.free || c.links.trial ? `This entry lists ${list(labels.map((label) => `a ${label}`))}.` : 'Only a paid page is listed. We can’t confirm a free option.';
    return `${access} ${cardMeta(c)}.`;
  },
  cardMeta,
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
    byDate: { heading: 'Browse the newest entries by date', previous: 'Previous', next: 'Next' },
    otherEntries: 'Other entries with only a paid page listed',
  },
  rows: { platform: 'Platform', city: 'City', country: 'Country', languages: 'Languages', tags: 'Categories', activity: 'Activity', firstSeen: 'First date on record', lastVerified: 'Entry date', linksChecked: 'Links last opened' },
  removal: { text: 'Are you the creator on this page and want it taken down? We remove it within seven days of confirming your request.', label: 'Request removal' },

  // --- home -------------------------------------------------------------------------------------
  home: {
    h1: 'Free OnlyFans: what can you see without paying?',
    lead: () => 'A free page costs nothing to follow, but posts and messages can cost extra. A trial gives you temporary access and may lead to a paid subscription.',
    intro: (s) => [
      `<a href="${s.hrefs.free}">Check what’s free</a> · <a href="${s.hrefs.trials}#check-offer">Check a trial before accepting</a>`,
      s.count ? `${offers(s)} Check the price on the platform before you join.` : 'Nobody is listed at the moment. You can still compare the terms of an offer you found elsewhere.',
    ],
    sections: (s) => [
      {
        heading: 'Free page, free trial or paid subscription?',
        html: [
          `<ul class="choices">
<li><a href="${s.hrefs.free}">Free page</a> <strong>No subscription fee</strong> Read the open posts. Skip anything with a separate price if you want to spend nothing.</li>
<li><a href="${s.hrefs.trials}">Free trial</a> <strong>Free for a set time</strong> Find the end date, the price afterwards and the deadline to cancel. A discount can cost money from day one.</li>
<li><span>Paid subscription</span> <strong>A fee for a stated period</strong> Check the full amount due today, how often it renews and which posts are still sold separately.</li>
</ul>`,
          `<p>OnlyFans separates pay-per-view purchases from subscription access. Its terms describe renewal for paid subscriptions. Check the specific offer before relying on any trial wording${onlyfansTerms}.</p>`,
        ],
      },
      {
        heading: 'What can cost money on a free page?',
        html: [
          `<p>A locked post or a message can have its own price: <a href="${G.ppv}">what PPV is and what you keep after buying</a>. Following a page and subscribing to it are also two different things: <a href="${G.follow}">what each opens on Fansly and Fanvue</a>. The <a href="${hub.magazine}">magazine</a> groups the other guides by question: what a free page can still cost, leaving a trial, paying and refunds, scams, and privacy.</p>`,
        ],
      },
      {
        heading: 'What “free OnlyFans” should never mean',
        html: [
          `<p>Stop if another site asks you to enter a password or download an app to unlock paid content. We do not link to leaked content, and we do not host any. Read <a href="${h('magazine/onlyfans-leaks-legal-safe')}">whether leak sites and unlock apps are legal or safe</a>. The <a href="${h('safety-for-fans')}">safety guide</a> shows how to spot a fake “free” site and what to do if you already paid.</p>`,
        ],
      },
      {
        heading: 'Who is listed here',
        html: [
          `<ul><li>Only creators who agreed to a listing.</li><li>A city or a photo only when the creator allowed it.</li><li>A trial link only with a recorded check within 30 days of the build.</li><li>The fullest entries come first, then the newest.</li></ul><p>We do not check anyone’s ID ourselves. OnlyFans asks creators for an ID document and photos before they can earn there${onlyfansTerms}. <a href="${s.hrefs.method}">How we verify</a> says what we check and what we do not. If you are a creator, see <a href="${h('creators')}">how a listing works</a>.</p>`,
        ],
      },
    ],
    faq: () => [
      { q: 'Do I need an account here?', a: 'No. You can compare offers here without signing up or paying us. Check any account or payment requirements on the platform itself.' },
      { q: 'Can you cancel a subscription for me?', a: 'No. Open the subscription on the platform where you joined. Removing a directory listing doesn’t cancel payments.' },
    ],
  },

  city: {
    h1: (c) => `Creators in ${c.label}`,
    lead: (s) => `${n(s.count, 'listed creator')} ${s.city.locative}. ${offers(s)}`,
    prose: (s) => [
      `The city comes from the entry and is shown with permission. We don’t confirm where someone lives or infer a language from a location. A creator can hide their city and still appear on the <a href="${s.hrefs.free}">free pages</a> or <a href="${s.hrefs.trials}">free trials</a> list.`,
      `${s.topTags.length ? `The most common categories here are ${list(s.topTags.map(lower))}. ` : ''}${s.combos.length ? `You can narrow this city list to ${list(s.combos)}. ` : ''}Check the platform name and price before following a link. The fullest entries come first, then the newest.`,
      listingHelp,
    ],
    faq: () => [],
  },

  category: {
    h1: (c) => `${c.label} Creators`,
    lead: (s) => `${n(s.count, 'entry', 'entries')} with the ${s.category.label} label. ${offers(s)}`,
    prose: (s) => [
      `The label comes from the entry. A creator can appear in several categories. Adding the counts across categories would count some people twice. The fullest entries come first, then the newest.${s.topCities.length ? ` Among entries with a public city, the most common locations include ${list(s.topCities.slice(0, 3))}.` : ''}${s.combos.length ? ` Separate ${lower(s.category.label)} lists cover ${list(s.combos)}.` : ''}`,
      `A category can’t tell you the price or what a subscription includes. Check the <a href="${s.hrefs.free}">cost of optional extras</a> and look for a <a href="${s.hrefs.trials}">trial end date</a> before you join.`,
      listingHelp,
    ],
    faq: () => [],
  },

  combo: {
    h1: (s) => `${s.category.label} Creators in ${s.city.label}`,
    lead: (s) => `${s.count} entries match both the category and city. ${offers(s)}`,
    prose: (s) => [
      `For a wider choice, see the whole <a href="${s.hrefs.category}">${lower(s.category.label)} category</a> or all <a href="${s.hrefs.city}">creators ${s.city.locative}</a>. The fullest entries come first, then the newest.`,
      'A combined list needs at least ten qualifying entries. We only show a city with permission. If a creator withdraws that permission, their entry drops out of this list even if the category stays the same.',
      `Before you join, look at the platform on the card. Check which posts cost extra on a <a href="${s.hrefs.free}">free page</a> and whether a <a href="${s.hrefs.trials}">trial renews</a>.`,
      listingHelp,
    ],
    faq: () => [],
  },

  // --- free hub --------------------------------------------------------------------------------------
  free: {
    h1: 'Is a free OnlyFans page really free?',
    lead: () => 'Yes, if the subscription price is zero and there’s no paid period scheduled. A locked post, a paid message or a tip can still cost money.',
    note: (s) => s.count ? `<a href="#listings">See ${n(s.count, 'listed free page')}</a>. Confirm the price on the platform.` : 'No eligible free pages are listed in this snapshot.',
    prose: (s) => [
      '<h2>How to keep the total at zero</h2>',
      `<ol class="checks"><li><strong>Check the page.</strong> Match the handle and the <a href="${h('safety-for-fans')}#check-link">official address</a> before you sign in.</li>
<li><strong>Check both prices.</strong> If it’s $0 today but costs money later, read the <a href="${s.hrefs.trials}#check-offer">trial or discount terms</a> first.</li>
<li><strong>Check what opens.</strong> Read the open posts. Leave a priced message, tip or second subscription alone unless you want to buy it. If you paid and the post stays locked, <a href="${G.locked}">run these checks before you pay again</a>.</li>
<li><strong>When you leave,</strong> check your subscriptions for a separate paid plan. Unfollowing a page alone is no proof that a renewal has stopped.</li></ol>`,
      '<h2>Can a free page cost more than a paid one?</h2>',
      `<p>Yes, if the subscription covers enough of what you’d otherwise buy. OnlyFans treats pay-per-view as a separate purchase${onlyfansTerms}.</p>`,
      costs,
      '<p>Skip both purchases and the free page costs $0. Buy both there and you pay $12. If the subscription includes just one, you still pay $10 + $6 = $16. If it covers both, you save $2.</p>',
      '<p>For your own comparison, add up only the purchases the subscription would replace in one billing period. If they equal the fee, you break even. If you can’t confirm what’s included, the saving is unknown.</p>',
      '<h2>Will I need a card?</h2>',
      `<p>OnlyFans requires payment information before you subscribe. A zero price alone doesn’t tell you which payment method you’ll need${onlyfansTerms}.</p>`,
      `<p>Prices on OnlyFans are usually in US dollars. Conversion or processing costs and tax can come on top${onlyfansTerms}. See <a href="${G.charge}">why a charge can be higher than the price</a>. If the total or next payment is unclear, stop before entering details${trialAdvice}.</p>`,
      `<p>On Fansly, following is free, but some creators require a verified payment method even to follow${fanslyHelp('12313819-difference-between-following-and-subscribing')}. See <a href="${G.follow}">what following opens and what only a subscription opens</a>.</p>`,
      `<p>Card refused on Fanvue? <a href="${G.declined}">Sort the error by who can fix it</a>. Asked for a selfie or an ID before a page opens? <a href="${G.ageCheck}">Why fan sites run an age check</a>. Before you load a wallet instead of paying by card, read <a href="${G.wallet}">what happens to wallet credit you don’t spend</a>.</p>`,
      `<p>Sharing a device or card? <a href="${h('magazine/is-onlyfans-anonymous-billing-privacy')}">Check what alerts and statements might reveal</a> before you pay.</p>`,
      '<h2 id="costs">What a free page can still cost</h2>',
      `<ul>
<li><a href="${G.ppv}">What PPV is</a>: a post or message with its own price, what you keep after buying it, and what a month on a free page can add up to.</li>
<li><a href="${G.follow}">Following vs subscribing</a>: what a free follow opens on Fansly and Fanvue, and what only a paid plan opens.</li>
<li><a href="${G.charge}">Why you paid more than the price</a>: tax, a transaction fee and currency conversion, added up in one example.</li>
<li><a href="${G.deals}">Discounts and bundles</a>: what a cheap first month costs over a year, and when a bundle paid upfront saves money.</li>
</ul>`,
      '<h2>About the list</h2>',
      `<p>We count a free page only when the entry has a separate free link on OnlyFans or Fansly. A trial alone never qualifies. A missing check date means we don’t know when the link was opened. If the page now asks you to pay, leave it and tell us.</p>`,
      listingHelp, editorialNote,
    ],
    faq: () => [],
  },

  // --- trials hub ----------------------------------------------------------------------------------
  trials: {
    h1: 'When does an OnlyFans free trial end?',
    lead: () => 'A trial lasts for a limited time. Check the end or renewal date in your subscriptions, which can differ from the last day to claim the link.',
    note: (s) => s.count ? `<a href="#listings">See ${n(s.count, 'listed trial link')}</a>. The check date tells you when someone opened the link. Your own end date is separate.` : 'No trial links qualify in this snapshot. We omit links without a valid check in the 30 days up to the build date.',
    prose: (s) => [
      '<h2 id="check-offer">What should I check before accepting an offer?</h2>',
      `<ol class="checks">
<li><strong>Destination.</strong> Match the platform and handle. <a href="${h('safety-for-fans')}#check-link">Check a suspicious link</a> before signing in.</li>
<li><strong>Today’s total.</strong> Check eligibility, currency, taxes and any card requirement. A discount with money due today is a paid offer: <a href="${G.deals}">what a discount costs after the first payment</a>.</li>
<li><strong>Dates.</strong> Find when access starts, when it ends and the last time you can cancel. Check the time zone. Set a reminder before the earliest deadline.</li>
<li><strong>Next payment.</strong> Look for automatic renewal, the full price and how often it repeats. Check whether messages and locked posts cost extra.</li>
<li><strong>How to leave.</strong> Find <a href="#renewal">where to cancel on your platform</a> and check when access ends. After cancelling, check the status and keep the confirmation privately.</li></ol>`,
      `<p>If you can’t find a price or deadline, leave the offer unconfirmed and ask the platform. The US Federal Trade Commission recommends checking the renewal terms before you sign up${trialAdvice}.</p>`,
      '<h2>Three dates that can look alike</h2>',
      '<p>Suppose a link says “claim by 8 May”. Your account says “renews 12 May”, and the offer says “cancel by 11 May”. The first date is for joining. To avoid the next payment under those terms, act before the 11 May cutoff. If the time or time zone is missing, ask support before relying on the last day.</p>',
      '<h2 id="renewal">Where to check renewal and cancellation</h2>',
      `<p><strong>OnlyFans.</strong> For a paid subscription, check your account and the creator’s page for Unsubscribe. The terms describe automatic renewal unless cancelled, with exceptions such as a price increase. The trial rule for services supplied directly by OnlyFans says they become paid unless cancelled before expiry. It excludes creator interactions. Check the creator’s offer to find out whether it renews${onlyfansTerms}.</p>`,
      `<p><strong>Fansly.</strong> Creators can offer trials${fanslyHelp('12327564-free-trials-or-lifetime-subscriptions')}. To stop a renewal, open Subscriptions, use the cogwheel and select “Don’t Renew Subscription”${fanslyHelp('12314322-managing-subscriptions')}.</p>`,
      `<p><strong>Fanvue.</strong> Its help page says an uncancelled trial converts to the normal paid price on expiry${fanvueHelp('7860795-how-do-fanvue-subscriptions-work')}. To stop it, open Manage My Subscriptions and choose Unsubscribe, by the day before renewal${fanvueHelp('7860541-how-do-i-cancel-a-subscription')}.</p>`,
      '<h2 id="after">After the trial</h2>',
      `<ul>
<li><a href="${G.cancel}">Cancel a Fansly or Fanvue subscription or free trial</a>: every step on each platform, the word that proves it worked and the last safe day.</li>
<li><a href="${G.uk}">UK subscription rules from 2027</a>: renewal reminders, an online way to cancel and two 14-day periods, for contracts made from 1 January 2027.</li>
<li><a href="${G.del}">Delete a Fansly or Fanvue account</a>: what to do first, what stops, and what is gone afterwards.</li>
</ul>`,
      '<h2>Why didn’t the link work?</h2>',
      `<p>A link can expire or run out of uses. Fanvue lets creators set both limits separately from the length of access${fanvueHelp('7860789-how-do-i-create-a-free-trial-link')}. A link alone can’t tell us whether you qualify, how many uses remain or what price you’ll see. If you see only a paid button, stop. If the whole page is missing, <a href="${h('magazine/onlyfans-search-not-working')}">check the account address</a>. For a page without a trial period, see <a href="${s.hrefs.free}">free pages</a>. If the offer opened but Fanvue refused your card, <a href="${G.declined}">check what the error means</a>.</p>`,
      `<p>Already charged? <a href="${h('safety-for-fans')}#unexpected-charge">Check the payment</a> with the platform, and read <a href="${h('magazine/onlyfans-refund-chargeback-for-fans')}">when your card issuer can reverse a charge</a>. For a renewal you forgot to cancel, see <a href="${G.refunds}">which cases Fansly and Fanvue review for a refund</a>. We can correct a listing here, but we can’t cancel a subscription or promise a refund.</p>`,
      listingHelp, editorialNote,
    ],
    faq: () => [],
  },

  // --- new -------------------------------------------------------------------------------------------
  new: {
    h1: 'New creator entries',
    lead: (s) => (s.count ? `We list ${n(s.count, 'entry', 'entries')} first recorded ${s.from === s.to ? `in ${s.to}` : `between ${s.from} and ${s.to}`}. An account may be older than its entry here.` : 'The newest entries in this directory. Nobody is listed yet.'),
    prose: (s) => [
      s.count
        ? `We sort by the first date in the roster. When a creation date is missing, that can be the date of an edit. It says nothing about posting activity. ${offers(s)}`
        : 'No entries qualify in this snapshot. New entries will appear here first, with the most recent one at the top.',
      `A new entry can be short, because a creator may add a city, a photo or more links later, or not at all. That says nothing about the page behind it. ${s.topTags.length ? `The most common categories among the new entries are ${list(s.topTags.map(lower))}. ` : ''}Look at the label on the card to see whether a page is free, has a trial or has a monthly price.`,
      `For creators with a free link on record, see the <a href="${s.hrefs.free}">free pages</a>. If you are thinking about a trial, read <a href="${s.hrefs.trials}">how a free trial works</a> first, mainly the part about the end date. <a href="${s.hrefs.method}">How we verify</a> explains what we look at before we add someone. For listing permissions, the <a href="${h('creators')}">page for creators</a> explains what you can change.`,
    ],
  },

  // --- best ------------------------------------------------------------------------------------------
  best: {
    h1: 'Best documented creator entries',
    lead: (s) => s.shown ? `We rank ${n(s.shown, 'entry', 'entries')} by the details and dates on record. We don’t measure popularity or rate what’s behind a paywall.` : 'No entries qualify in this snapshot. Only entries with enough public details can appear.',
    note: (s) => `See <a href="${s.hrefs.method}">how we score entries</a>. A high score can still mean a paid page.`,
    prose: (s) => [
      'We show up to 30 entries. Completeness carries the most weight, followed by how recently the entry changed and how long it has been listed. The order can change as entries age or others join.',
      s.shown
        ? `${offers(s)}${s.categories.length ? ` The most common categories in the ranking are ${list(s.categories.slice(0, 3).map(lower))}.` : ''} A creator who prefers not to show a city or a photo gets fewer points for it. That is a limit of the formula, not a judgement.`
        : 'No entry meets the conditions for this list in this snapshot.',
      'We do not rate content, because we cannot do that fairly. Taste is personal, and we have not subscribed to every page. Use this list to find entries with enough details to decide, then look at the official page yourself.',
      `If you do not want to pay at all, start with the <a href="${s.hrefs.free}">free pages</a>. If you want to look at a paid page first, read <a href="${s.hrefs.trials}">how free trials work</a>. The <a href="${s.hrefs.new}">newest entries</a> have their own page.`,
    ],
    faq: () => [],
  },

  magazine: {
    h1: 'Magazine',
    published: 'Published',
    updated: 'Updated',
    intro: [
      'These guides answer what fans ask before and after they pay: why a page or trial link won’t open, who can see that you subscribed, how to tell whether an email from OnlyFans is real, whether leak sites are legal or safe, and what to do about a charge you didn’t expect.',
      'Each statement about a platform or a law links to its source with the date we read it. If we could not check something, we leave it out rather than guess. The questions come from what fans ask in public forums, which we read but never quote.',
      `<strong>Costs, leaving and safety.</strong> <a href="${hub.free}#costs">What a free page can still cost</a> covers <a href="${G.ppv}">paid posts and messages (PPV)</a>, <a href="${G.follow}">following vs subscribing</a>, <a href="${G.charge}">a charge above the price</a> and <a href="${G.deals}">discounts and bundles</a>. <a href="${hub.trials}#after">After the trial</a> covers how to <a href="${G.cancel}">cancel on Fansly or Fanvue</a>, the <a href="${G.uk}">UK subscription rules from 2027</a> and how to <a href="${G.del}">delete an account</a>. The <a href="${hub.safety}#more">safety guide</a> covers <a href="${G.offPlatform}">paying a creator outside the platform</a>, <a href="${G.blackmail}">online blackmail</a> and a <a href="${G.hacked}">hacked fan account</a>.`,
      `<strong>Paying and getting money back.</strong> <a href="${G.wallet}">Wallet credit</a>: what happens to money you pay in before you spend it. <a href="${G.declined}">Card declined on Fanvue</a>: the errors, sorted by who can fix them. <a href="${G.refunds}">Fansly and Fanvue refund rules</a>: the cases each platform reviews, and what a bank dispute does to a Fanvue account. <a href="${G.locked}">Paid, but the content is locked</a>: the checks to run before you pay a second time. <a href="${G.shift}">Shift Holdings Ltd</a>: a name on your statement, and how to find out whether the charge was yours. <a href="${G.refund}">Charged by OnlyFans?</a>: what your card issuer must do, and by when.`,
      `<strong>Privacy and age checks.</strong> <a href="${G.privacy}">Is OnlyFans anonymous?</a>: what a creator, your bank and your inbox can show. <a href="${G.ageCheck}">Why fan sites ask for a selfie</a>: which laws require an age check, who runs it and what happens if you refuse.`,
      `Compare <a href="${h('free-onlyfans')}">free pages</a> and <a href="${h('free-trials')}">trials</a>, <a href="${h('safety-for-fans')}">check a suspicious link</a> or <a href="${h('contact')}">suggest a correction</a>.`,
    ],
  },

  notFound: {
    title: 'Page not found',
    h1: 'This page does not exist',
    description: 'This page may have moved or been removed. Compare free access and trials, report a broken link or find the removal instructions.',
    body: `<p>Check the spelling of the address. A page may also have moved or been removed. You can go to the <a href="${h('')}">home page</a>, the <a href="${h('free-onlyfans')}">free pages</a> or the <a href="${h('free-trials')}">free trials</a>.</p><p><a href="${h('removal')}">Request removal</a> or <a href="${h('contact')}">report a broken link</a>.</p>`,
  },
};
