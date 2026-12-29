// Five launch articles (prompts/10 §Magazine). Authored English, 900–1,400 words each; bodies are HTML and every
// article links 4+ hubs. City and category hub links come from the caller, so an article never links a hub that
// the current snapshot cannot produce (gate 18). Hub hrefs are the EN slugs under the locale root.
import type { Article } from '@directory/core/site/types.ts';
import { slugs } from './slugs.ts';

export type HubLink = { label: string; href: string };
export type ArticleContext = { cities: HubLink[]; categories: HubLink[] };

const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '') + '/').pathname;
const h = (slug: string): string => `${base}${slug}/`;
const AUTHOR = process.env.AUTHOR_NAME ?? 'The editorial team';
const PUBLISHED = '2026-09-10';
const MODIFIED = '2026-09-10';
const a = (l: HubLink): string => `<a href="${l.href}">${l.label}</a>`;
const joinLinks = (items: HubLink[]): string => (items.length < 2 ? items.map(a).join('') : `${items.slice(0, -1).map(a).join(', ')} and ${a(items[items.length - 1]!)}`);

export function articles(ctx: ArticleContext): Article[] {
  const topCities = ctx.cities.slice(0, 3);
  const topCategories = ctx.categories.slice(0, 3);
  const cityExample = topCities.length ? `the ${joinLinks(topCities)} ${topCities.length === 1 ? 'list' : 'lists'}` : `the city lists on the <a href="${h('')}">home page</a>`;
  const categoryExample = topCategories.length ? `${joinLinks(topCategories)}` : `the categories on the <a href="${h('')}">home page</a>`;

  return [
    {
      slug: 'how-to-find-onlyfans-creators',
      title: 'How to Find OnlyFans Creators: A Practical Guide',
      description: 'Why the platform’s own search fails, and how to find creators by name, handle, city, category and link type without wading through leak sites.',
      excerpt: 'The platform’s search only works on exact usernames and cannot filter by anything. This guide walks through the ways that do work: name and handle, city, category and link type, plus what to avoid.',
      published: PUBLISHED,
      modified: MODIFIED,
      author: AUTHOR,
      body: `
<p>Anyone who has tried to find a creator through the platform’s own search knows why directories exist. The search box matches usernames, not names, and it offers no filters at all: no city, no language, no content style, no way to tell a free page from a paid one before you click. That is a business decision rather than a bug. The platform is built for creators to bring their own audience from social media, not for you to browse. This guide covers the routes that actually work, roughly in the order you should try them.</p>

<h2>Start with what you know: name or handle</h2>
<p>If you have a handle, the exact one with the @ removed, the platform search finds it. If you only have a name, it usually does not, because most creators use a handle that differs from their display name. The trick is to search the name on a directory instead. Each creator page on this site is titled with the name and the handle together, so a query like a first name plus the word “onlyfans” lands on a page that shows both, along with the city, categories and the links that were live at the last check. If you are not sure the person you remember is the same account, the profile image and the social profiles listed on the page settle it without paying anything.</p>
<p>Two cautions. First, display names change; handles almost never do. Note the handle once you find it. Second, if a search for a name returns a page on a site you do not recognise, promising “leaked” or “free” content, close it. Those sites do not have what they claim, and the ones that do are hosting stolen material. The official page is the only place the content legitimately lives.</p>

<h2>When the name is all you have</h2>
<p>Sometimes the only clue is a first name and a city, or a screenshot with the display name cut off. That is enough more often than you would think. Search the name together with the city on a normal search engine; a directory page that carries both in its title is usually the first useful result, because the platform itself does not expose city anywhere. If the name is common, add a category word you remember, such as “tattooed” or “cosplay”. Failing that, the related-creators block at the bottom of any profile here is built from shared city, categories and language, so landing on a near miss often puts the right account one click away.</p>

<h2>Search by city</h2>
<p>Most people who reach a directory are looking for someone local, and city is the filter the platform lacks most obviously. A city page here lists every verified creator whose own public details place them there, sorted by activity at the last check and then by how complete the profile is. Start with ${cityExample}. Two things are worth knowing. Not every creator states a city; those who only state a country appear in the country-level data on their profile but not on any city page. And small city lists are short on purpose: a list of six accounts that really are in a city is more useful than sixty of which half are not.</p>
<p>If your city has no page yet, that is because there are not enough verified creators there to justify one. The nearest large city is the next stop, and the <a href="${h(slugs.free)}">free pages</a> hub lists every creator in the index regardless of location.</p>

<h2>Search by category</h2>
<p>Category search is for when style matters more than place. Categories on this site come from a fixed list of 22 labels and are assigned by us after looking at the public feed, not copied from a creator’s hashtags. The distinction matters: hashtags are marketing, and everyone tags everything to be found. An editorial label describes what the account actually posts. Browse ${categoryExample} to see the pattern; each category page also links to the category-by-city pages that have enough creators to exist, which is where the most specific searches end up.</p>

<h2>Decide what you want to spend, if anything</h2>
<p>Three link types exist and every card on this site labels them. A free page costs nothing to follow and shows the regular feed, usually with individually priced extras on top. A free trial is time-limited access to a full, otherwise paid page. A VIP page is a plain paid subscription. The <a href="${h(slugs.free)}">free pages</a> hub and the <a href="${h(slugs.trials)}">free trials</a> hub list every creator by link type, and the differences, including the end-of-trial trap, are covered in <a href="${h(`${slugs.magazine}/free-onlyfans-vs-free-trials`)}">free pages versus free trials</a>.</p>

<h2>Use social media, carefully</h2>
<p>Creators promote themselves on X, Reddit, TikTok and Instagram, and a link-in-bio page usually leads to the official account. This works, but it is slow, half the results are advertising, and a share of the links are expired trials. When a creator’s social profiles are listed on their page here, that is exactly what they are for: confirming the account is real and active before you click through.</p>

<h2>What to avoid</h2>
<ul>
<li>“Finder” tools that ask you to log in with your platform account. There is no legitimate reason for that.</li>
<li>Sites that host galleries or videos. They are either stolen or bait.</li>
<li>Directories with no verification statement, no removal page and no date on anything. Stale links are the least of their problems.</li>
<li>Paying for a “search service”. Everything described on this page is free.</li>
</ul>

<h2>A short checklist</h2>
<p>If you do not know whom you are looking for, start with the <a href="${h(slugs.best)}">best</a> ranking, which sorts complete, recently verified profiles in a mechanical and transparent order. If place matters, go to a city page and narrow by category from there. If money matters, start with the free pages. If you want new faces, the <a href="${h(slugs.new)}">new creators</a> page shows the latest additions. Every route ends the same way: on a creator’s profile page, with the official buttons, and then on their own page. The index rebuilds daily, so if someone is missing today they may be listed tomorrow; how listings are chosen and checked is set out on the <a href="${h(slugs.method)}">how we verify</a> page.</p>`,
    },
    {
      slug: 'free-onlyfans-vs-free-trials',
      title: 'Free OnlyFans Pages vs Trial Links: What Each Actually Gets You',
      description: 'A free page and a free trial are different products. What each includes, what it costs after the first click, and how to pick the right one.',
      excerpt: 'A free page is a permanent no-cost follow with paid extras. A free trial is temporary access to a paid page that usually converts to a subscription. Here is what each actually includes and how to choose.',
      published: PUBLISHED,
      modified: MODIFIED,
      author: AUTHOR,
      body: `
<p>“Free” means two different things on the platform, and confusing them is the single most common way people end up paying for something they did not intend to. This article separates the two, explains what sits behind each, and gives a simple rule for choosing. Both lists on this site, the <a href="${h(slugs.free)}">free pages</a> hub and the <a href="${h(slugs.trials)}">free trials</a> hub, are built from the same records, so the labels on every creator card match what is described here.</p>

<h2>The three link types</h2>
<p>A creator’s account can be reached in up to three ways. A <strong>free page</strong> is an account with a subscription price of zero: following costs nothing and the feed is visible immediately. A <strong>free trial</strong> is a link the creator generates for a paid account that lets you in for a fixed period without paying. A <strong>VIP page</strong> is a paid account with no free route in. Some creators run a free page and a separate paid page in parallel; others run only one account and hand out trial links to it. On this site every card shows which of the three an account offers, and the profile page has a separate button for each.</p>

<h2>What a free page includes</h2>
<p>The regular feed: posts, photos and videos the creator chooses to publish to everyone who follows. What it does not include is the content sold individually. Most free pages earn through pay-per-view messages and locked posts with a price attached, and some charge for direct messages. None of it is compulsory. If you only follow, you spend nothing, ever. The disappointment people run into is expecting a free page to show what the paid page shows. It does not, by design: the free page is the preview and the paid material is the product.</p>
<p>A free page is also permanent in the sense that matters. It never converts to a paid subscription on its own, there is no end date, and nothing is charged unless you buy a specific item and confirm the price first.</p>

<h2>What a free trial includes</h2>
<p>Everything a paying subscriber sees, for the length of the trial. That is the whole point: it is the only honest way to judge a paid page before spending, because you see the actual posting rhythm, the actual amount of content included in the subscription, and how much of it is extra pay-per-view on top. Creators decide the trial length and can limit how many people may use a link, so trial links expire more often than any other link type. This site rechecks them most often for that reason and drops expired ones at the next rebuild.</p>

<h2>The end-of-trial rule</h2>
<p>A trial normally converts to a paid subscription when it ends unless you cancel before the end date. The platform shows this clearly when you accept the trial, but it is easy to forget a week later. The rule is simple: when you accept a trial, note the end date, and if you are not staying, cancel in your settings before it arrives. After cancelling you keep access until the trial expires, so there is no reason to wait. If you want no risk of a charge at all, a free page is the only option that guarantees it.</p>

<h2>Paid extras on both</h2>
<p>Pay-per-view exists on free pages and on paid pages alike. On a free page it is the creator’s main income; on a paid page it is extra on top of the subscription. Either way the platform shows the price and asks you to confirm before charging, so there is no such thing as an accidental purchase, only a hasty one. During a trial, pay-per-view still costs money; the trial covers the subscription, not the extras.</p>

<h2>Prices change, and so do trials</h2>
<p>Creators set their own subscription price and can change it, run discounts for a period, or switch a paid page to free and back. A page that was free last month can carry a price this month, and a trial link that worked yesterday may have hit its limit today. This is why the labels on this site are rechecked on a schedule rather than set once: the record shows what the link offered at the last verification, and the profile page shows the month that check happened. When you land on a page and the price does not match the label, the label is stale, not wrong on purpose; the next rebuild corrects it, and the <a href="${h('contact')}">contact page</a> speeds that up.</p>

<h2>How to choose</h2>
<ul>
<li>Never heard of the creator? Follow the free page if there is one. It costs nothing and shows the style and posting rhythm.</li>
<li>Already interested and there is a trial? Take it, note the end date, and judge the page on what you see during the trial.</li>
<li>No free page and no trial? The VIP page is a plain subscription; the profile page here shows the city, categories, languages and social profiles that help you decide whether it is worth it.</li>
</ul>

<h2>Where the lists come from</h2>
<p>The <a href="${h(slugs.free)}">free pages</a> hub lists every creator in the index with a free page; the <a href="${h(slugs.trials)}">free trials</a> hub lists every creator with a live trial link. Both are sorted by activity at the last check and then by profile completeness, both are rebuilt daily, and every link on them goes to the creator’s official page and nowhere else. The most complete and most recently verified profiles overall are in the <a href="${h(slugs.best)}">best</a> ranking, and the checks behind all of this are described on the <a href="${h(slugs.method)}">how we verify</a> page. If you are still working out how to find a specific creator, start with <a href="${h(`${slugs.magazine}/how-to-find-onlyfans-creators`)}">the search guide</a>.</p>`,
    },
    {
      slug: 'onlyfans-search-not-working',
      title: 'OnlyFans Search Not Working? Why It Fails and What to Do Instead',
      description: 'The platform’s search matches usernames only and hides accounts for several reasons. The causes, the fixes that work, and how to find a creator when search will not.',
      excerpt: 'Search on the platform matches exact usernames and nothing else, and several things make an account invisible to it. Here are the actual causes, the fixes worth trying, and the way around it.',
      published: PUBLISHED,
      modified: MODIFIED,
      author: AUTHOR,
      body: `
<p>“Search not working” is one of the most common complaints about the platform, and most of the time the search is working exactly as designed. The design is just narrower than people expect. This article explains how the search actually behaves, lists the reasons an account you know exists does not show up, and gives the fixes in the order that resolves the most cases. The last section covers what to do when the search genuinely cannot help.</p>

<h2>How the search actually works</h2>
<p>The search box matches usernames. Not display names, not bios, not the words in posts. If a creator’s display name is “Anna” and the handle is “anna_official_x”, searching “Anna” finds nothing. Searching a fragment of the handle usually does. There are no filters: no location, no language, no category, no free-versus-paid. Results depend on the account being public, active and not restricted in your region. Once you know that, most “failures” become obvious.</p>

<h2>The common causes</h2>
<ol>
<li><strong>You are searching a name, not a handle.</strong> By far the most frequent cause. Find the handle from the creator’s social profiles or from their page on this directory, which lists both.</li>
<li><strong>A typo or an old handle.</strong> Handles can be changed, and a creator who renamed the account leaves the old one dead. Directories that recheck links, like this one, drop the old handle at the next rebuild and show the current one.</li>
<li><strong>The account is closed, suspended or set to hidden.</strong> Hidden accounts do not appear in search at all and can only be reached by direct link. Suspended and closed ones are gone until the creator brings them back.</li>
<li><strong>Region restriction.</strong> Creators can block specific countries. If you are in one, the account is invisible to you in search and returns an error by direct link. A travel or VPN change is why an account “disappears” for some people.</li>
<li><strong>You are logged out or using the wrong client.</strong> Search behaves differently when logged out, and third-party apps sometimes lag behind. Use the website, logged in.</li>
<li><strong>Cache and app state.</strong> A stale session can return empty results. Log out, clear the site’s data or restart the browser, and try again.</li>
</ol>

<h2>The fixes, in order</h2>
<p>Confirm the exact handle first. Search that, logged in, on the website. If it still fails, try the direct URL, which is the platform domain followed by the handle. A “not found” page there means the account is gone or hidden; an error mentioning availability means a region block. If the direct URL works but search does not, the account is hidden from search on purpose, and the direct link is the only way in. At that point, save the link; a directory page like the ones here keeps the current official link for you.</p>

<h2>Web versus app</h2>
<p>The platform runs primarily as a website, and the mobile experience is the same site in a browser or in a wrapper that follows the app-store rules of the phone. Those rules are stricter than the web, so some accounts and some features are simply not visible from a phone wrapper that they are visible from a desktop browser. If a search fails on a phone, try the same search in a desktop browser before assuming the account is gone. The reverse is rarely true; if something is missing on the desktop site while logged in, the causes above apply.</p>

<h2>Quick diagnosis</h2>
<ul>
<li>Search finds nothing, direct link works: the account is hidden from search. Save the direct link.</li>
<li>Search finds nothing, direct link says not found: renamed, closed or suspended. Check the creator’s social profiles for a new handle.</li>
<li>Search finds nothing, direct link shows an availability error: region block. Nothing you do on the site changes this.</li>
<li>Search finds the wrong account: two creators with similar handles. Confirm through the profile image and the social profiles listed on a directory page.</li>
<li>Search returns an empty page or spins forever: session or cache. Log out, clear the site data, log back in.</li>
</ul>

<h2>When the account is really gone</h2>
<p>Creators close accounts, take breaks and rename. If the direct link is dead and the social profiles are quiet, the account is gone for now. Do not go looking for the content elsewhere: whatever a leak site offers is either stolen or fake, and both are a bad deal. Checking a directory later is the reasonable option, because a creator who returns under a new handle reappears in verified sources and, from there, in the index.</p>

<h2>What to use instead of search</h2>
<p>A directory does what the platform’s search will not. On this site you can start from a city list such as ${cityExample}, from a category such as ${categoryExample}, from the <a href="${h(slugs.free)}">free pages</a> hub if cost matters, or from the <a href="${h(slugs.new)}">new creators</a> page if you want recent additions. Every profile page shows the name and the handle together, the link types the account offers, and when the links were last checked, so a dead link is the exception rather than the rule. The <a href="${h(slugs.method)}">how we verify</a> page explains how those checks work. For the full set of search routes, including social media and what to avoid, read <a href="${h(`${slugs.magazine}/how-to-find-onlyfans-creators`)}">how to find creators</a>.</p>

<h2>A note for creators</h2>
<p>If people tell you they cannot find you, the causes above apply in reverse. Put the handle, not just the display name, on your social profiles. Do not rely on search at all; use a link-in-bio page and keep it current. And if your listing on this directory shows an old handle or a dead trial link, the <a href="${h('contact')}">contact page</a> gets it corrected at the next daily rebuild.</p>`,
    },
    {
      slug: 'is-onlyfans-anonymous-billing-privacy',
      title: 'Is OnlyFans Anonymous? Billing, Bank Statements and Privacy',
      description: 'What a creator can see about you, what shows on your bank statement, how to choose a username and email, and what a directory like this one does and does not track.',
      excerpt: 'Subscribing is not anonymous, but it is more private than most people fear. What the creator sees, what your bank sees, the choices that matter, and what this site itself does not record.',
      published: PUBLISHED,
      modified: MODIFIED,
      author: AUTHOR,
      body: `
<p>The honest answer is: no, subscribing to a creator is not anonymous, but it is considerably more private than most people fear, provided you make a few choices deliberately. This article goes through what the creator sees, what your bank sees, what the platform keeps, and what a directory like this one does and does not record about you. It is written for subscribers; creators have their own set of concerns that deserve a separate piece.</p>

<h2>What the creator sees</h2>
<p>Your username, your display name if you set one, your profile picture if you upload one, and whatever you write in messages. Not your legal name, not your card details, not your email address, not your location. Creators see aggregate statistics about their subscribers, not identities. The practical consequence is that your username is the single most important privacy decision you make. Do not reuse a handle you use anywhere else, and do not use your name.</p>

<h2>What your bank sees</h2>
<p>A card payment produces a line on your statement with a merchant descriptor. The descriptor for payments on the platform has historically named the operating company rather than the site, and it has changed over time; check the platform’s current help pages for the exact wording before you subscribe, and assume that anyone who reads your statements carefully could work out what it is. There is no way to make a card payment invisible on a statement, and services that promise to do so are the ones to worry about. If statement privacy matters, the options are a prepaid card, a separate account used only for this, or not subscribing.</p>

<h2>What the platform keeps</h2>
<p>An email address, a payment method and the usual activity logs. The platform requires identity verification from creators, not from subscribers, so you are not asked to upload documents to subscribe. Use an email address that is not tied to your work or your family, and enable two-factor authentication: the biggest realistic privacy risk for a subscriber is somebody else getting into the account, not the platform disclosing anything.</p>

<h2>Screenshots, downloads and content protection</h2>
<p>Downloading or sharing paid content is a breach of the platform’s terms and, for the creator, a real financial harm. Creators can and do watermark content with subscriber usernames, which means a leaked file can be traced back to the account that captured it. That is a good reason to treat paid content as something you rent access to, not something you own. It is also why this site hosts nothing: the content belongs on the creator’s page, and only there.</p>

<h2>Email, notifications and shared devices</h2>
<p>The platform sends email: receipts, notifications when a creator you follow posts, and marketing unless you turn it off. On a shared mailbox those emails say more than the bank statement does. Use a dedicated address, switch off promotional email in the settings, and keep post notifications off unless you want them. On a shared phone or laptop, log out rather than relying on a closed tab, and check that the browser is not saving the password to a profile somebody else can open. Browser history is the other obvious trace; a private window avoids it, and so does simply clearing it.</p>

<h2>What creators can and cannot do with your data</h2>
<p>A creator can block you, can see when you last subscribed, and can see the tips and purchases you made on their page. They cannot see your payment method, cannot message you outside the platform unless you gave them a way to, and cannot find out who you are from the subscription alone. If a creator asks you to pay through another channel or to share identifying details, that is a red flag for you, and against the platform’s rules for them; keep everything on the official page.</p>

<h2>What this directory records</h2>
<p>Nothing that identifies you. There are no cookies, no accounts, no third-party scripts and no tracking parameters on outbound links; the <a href="${h('cookies')}">cookie page</a> tells you how to check that yourself, and the <a href="${h('privacy')}">privacy policy</a> has the full statement. When you click a creator’s button you go straight to the official page and we do not record the click. Server access logs exist, as on any site, and are used for security and capacity only.</p>

<h2>Choices that matter, in order</h2>
<ol>
<li>A username that is used nowhere else and contains no part of your name.</li>
<li>A dedicated email address with two-factor authentication.</li>
<li>A payment method whose statement you control: a prepaid card or a separate account if your statements are seen by others.</li>
<li>Free pages first. A <a href="${h(slugs.free)}">free page</a> generates no payment at all, and a <a href="${h(slugs.trials)}">free trial</a> generates none until it converts, which you can prevent by cancelling before the end date.</li>
<li>No downloads, no screenshots, no sharing.</li>
</ol>

<h2>What nobody can protect you from</h2>
<p>A shared device with a logged-in session, a browser that autofills your real name, a card that belongs to somebody else, or a message in which you volunteer identifying details. Privacy on the platform is mostly about your own habits. The platform, the creator and this directory each hold less about you than a normal online shop does; the leaks that actually happen come from the subscriber’s side.</p>
<p>If you are choosing whom to follow with privacy in mind, the <a href="${h(slugs.best)}">best</a> ranking favours profiles that are complete and recently verified, which is a reasonable proxy for creators who run their accounts carefully, and the <a href="${h(slugs.method)}">how we verify</a> page explains what is checked. For the difference between free pages and trials in detail, read <a href="${h(`${slugs.magazine}/free-onlyfans-vs-free-trials`)}">free pages versus free trials</a>.</p>`,
    },
    {
      slug: 'onlyfans-creators-by-city-guide',
      title: 'OnlyFans Creators by City: A Guide to the Local Lists',
      description: 'How the city lists on this site are built, which cities have a page today, what category-by-city pages are, and how to use a local list well.',
      excerpt: 'City is the filter the platform lacks. This guide explains how the local lists here are built, links every city that currently has a page, and explains why some cities do not have one yet.',
      published: PUBLISHED,
      modified: MODIFIED,
      author: AUTHOR,
      body: `
<p>City is the most requested filter the platform does not have, and it is the backbone of this directory. Every verified creator whose own public details include a city is listed on that city’s page, and every city page is built the same way, from the same records, with the same sort order. This guide explains how the lists work, links the cities that have a page right now, and says plainly why the others do not yet.</p>

<h2>How a city list is built</h2>
<p>The city on a profile comes from the creator’s own public details, as recorded by the source that supplied the record. Nothing is inferred from language or from where an account seems to post, and if a creator only states a country, no city is recorded at all. When the record is rechecked, the city is rechecked with it. A city page lists every creator with that city, sorted by activity at the last check and then by how complete the profile is, so the first row is the freshest and best-described set of accounts. Each card shows whether the account offers a free page, a free trial or a VIP subscription, and the profile behind it shows languages, categories and social profiles.</p>

<h2>Why some cities have no page</h2>
<p>A city page is only worth offering to search engines when it lists enough complete profiles; below that threshold the page exists for browsing but is withdrawn from search results, and below one listed creator it does not exist at all. That is deliberate. A city page with two accounts is not a useful result, and a directory full of them is what makes search engines distrust the whole site. The city deck currently covers the main cities of the United States, the United Kingdom and Ireland, Canada, Australia and New Zealand. Pages appear automatically as verified creators from those cities enter the index.</p>

<h2>Cities with a page today</h2>
${ctx.cities.length ? `<p>These city lists exist right now, most creators first:</p>\n<ul>\n${ctx.cities.map((c) => `<li>${a(c)}</li>`).join('\n')}\n</ul>` : `<p>No city has enough verified creators for a list yet. The <a href="${h(slugs.free)}">free pages</a> hub and the <a href="${h(slugs.new)}">new creators</a> page list every creator in the index regardless of location, and city pages appear automatically as inventory grows.</p>`}
<p>The full set of cities, including those waiting for inventory, is listed on the <a href="${h('')}">home page</a>. If your city is not there at all, the <a href="${h('contact')}">contact page</a> is the way to suggest it; cities are added to the deck when there is evidence of verified creators to fill them.</p>

<h2>Category-by-city pages</h2>
<p>When enough creators in one city share a category, a combined page is generated: ${topCategories.length ? `${joinLinks(topCategories)} creators` : 'a category’s creators'} in a specific city, for example. These pages are the most specific listings on the site and the closest thing to a real local search. They are only created where the numbers justify them; a combination that would list two or three accounts is not generated as a page at all, so if you cannot find one, it is because it would have been empty. The category pages link to every combination that exists for that category, and each city page links to every combination that exists for that city.</p>

<h2>Country-only profiles and languages</h2>
<p>A creator who states a country but no city appears on no city page, but the country and the languages are still on the profile, and both are used when the related-creators block is built. Languages are recorded separately from location on purpose: a creator based in one country may post in another language, and for many subscribers the language is the filter that actually matters. The profile table shows both, and the profile prose says which languages messages and captions arrive in. The English edition of this directory covers the United States, the United Kingdom, Ireland, Canada, Australia and New Zealand; creators from other countries who post in English can also appear here, and creators who post in German, French, Spanish, Hungarian or Czech have their own editions, linked from every page that exists in more than one language.</p>

<h2>What “near me” means here</h2>
<p>Nothing more precise than the city. The directory never shows an address, a district or a map, and it never will. The point of the city field is to help you find creators who share your language and time zone and who might do local meet-ups or events on their own terms; it is not a locating tool, and the <a href="${h('terms')}">terms of use</a> say so. If a creator prefers not to state a city, the profile simply shows a country, and that is the end of it.</p>

<h2>How to use a local list well</h2>
<ol>
<li>Open the city page and read the first row: it holds the accounts that were active at the last check.</li>
<li>Use the category links on the page to narrow to a style, or the category-by-city links if they exist.</li>
<li>Check the link labels before clicking. A free page costs nothing; a trial has an end date; a VIP page is a paid subscription. The <a href="${h(slugs.trials)}">free trials</a> hub and the <a href="${h(slugs.free)}">free pages</a> hub list every creator by link type if that is your first filter.</li>
<li>Open the profile, look at the languages and the social profiles, then use the official button.</li>
</ol>
<p>The index is rebuilt every day, so a city list changes as creators are added, verified again or removed. The <a href="${h(slugs.best)}">best</a> ranking shows which cities the most complete profiles come from, and the <a href="${h(slugs.method)}">how we verify</a> page describes how the city field and everything else on a profile is checked. If the city route does not find what you want, <a href="${h(`${slugs.magazine}/how-to-find-onlyfans-creators`)}">the search guide</a> covers the other ways in.</p>`,
    },
  ];
}
