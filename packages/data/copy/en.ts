// English copy deck for the uniqueness engine. Authored, not generated.
// Tone (prompts/10-en.md): plain, factual, second person; trust over enthusiasm.
// No pronouns for the creator — the roster is mixed and the record has no gender field.

import type { Deck } from './index.ts';

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

export const en: Deck = {
  locale: 'en',

  tagLabels: {
    blonde: 'Blonde', brunette: 'Brunette', redhead: 'Redhead', curvy: 'Curvy', petite: 'Petite', fit: 'Fit',
    tattooed: 'Tattooed', alt: 'Alt', goth: 'Goth', milf: 'MILF', latina: 'Latina', asian: 'Asian', ebony: 'Ebony',
    cosplay: 'Cosplay', gamer: 'Gamer', 'girl-next-door': 'Girl Next Door', feet: 'Feet', couples: 'Couples',
    bbw: 'BBW', fetish: 'Fetish', natural: 'Natural', glamour: 'Glamour',
  },

  platformLabels: { onlyfans: 'OnlyFans', fansly: 'Fansly', other: 'the creator platform' },

  linkLabels: { free: 'a free page', trial: 'a trial', vip: 'a VIP page' },

  linkDetail: {
    free: 'The free page costs nothing to follow and shows the regular feed, which is the sensible place to start before committing to anything paid.',
    trial: 'The trial is time-limited access to the full page; when it runs out you decide whether to stay, so it is a low-risk way to see what a subscription actually includes.',
    vip: 'The VIP page is a paid subscription with no free tier, so you know exactly what you are getting into before you go there.',
    'free+trial': 'The free page shows the regular feed at no cost, and the trial adds time-limited access to the full page, so you can look before you pay anything at all.',
    'free+vip': 'The free page is the no-cost preview; the VIP page is the paid subscription with the full content behind it.',
    'trial+vip': 'The trial gives you time-limited access to the full page; the VIP link is the ongoing paid subscription for when the trial ends.',
    'free+trial+vip': 'That is the full set: a free feed to follow, a time-limited trial of the full page, and the paid VIP subscription for the complete content.',
  },

  socialLabels: {
    instagram: 'Instagram', x: 'X', twitter: 'Twitter', tiktok: 'TikTok', telegram: 'Telegram', reddit: 'Reddit',
    youtube: 'YouTube', snapchat: 'Snapchat', twitch: 'Twitch',
  },

  activityPhrases: {
    online: 'was online at the time of our last check',
    recent: 'had posted recently at the time of our last check',
    unknown: 'did not show a recent activity signal at the time of our last check',
  },

  list: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`),

  monthYear: (iso) => new Date(iso).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' }),

  tenure: (m) => (m === 0 ? 'less than a month' : m === 1 ? 'a month' : m <= 12 ? `${NUMBER_WORDS[m]} months` : `${m} months`),

  blocks: {
    opening: [
      (s) => `${s.name} is on ${s.platform} as @${s.handle}. This page collects the details we could verify about the account: where the creator is based, what the content leans toward, and which links are live right now, so you can decide before you leave the site.`,
      (s) => `This is the listing for ${s.name}, who posts on ${s.platform} under @${s.handle}. Everything below comes from the account itself or from our own checks, not from a scraped bio, and the record has been part of this index since ${s.listedSince}.`,
      (s) => `@${s.handle} is the ${s.platform} handle of ${s.name}. We keep one page per creator with the facts that actually help you choose: location, languages, content style, and the exact links that were working when we last checked in ${s.verifiedOn}.`,
      (s) => `${s.name} publishes on ${s.platform} as @${s.handle}, and this page is the short, factual version of that account. No leaked media, no reposts: only a summary of what the account offers and a direct link to the official page.`,
      (s) => `Looking for ${s.name} on ${s.platform}? The account is @${s.handle}. Below is what we know about it, checked by hand rather than copied from an aggregator, so the details should match what you find when you click through.`,
      (s) => `The ${s.platform} page of ${s.name} (@${s.handle}) has been in our directory since ${s.listedSince}. We list it because the account passed adult verification and had enough real information to describe: the summary on this page is built from those facts.`,
      (s) => `${s.name} goes by @${s.handle} on ${s.platform}. Rather than repeating the account's own bio, this page sticks to verifiable points, such as location, content style and link types, and sends you to the official page for everything else.`,
      (s) => `Here is the directory entry for ${s.name}, whose ${s.platform} handle is @${s.handle}. We last confirmed the account was live in ${s.verifiedOn}, and every link on this page was checked at the same time.`,
      (s) => `${s.name} is a verified ${s.platform} creator listed here as @${s.handle}. Think of this page as an index card: the essentials at a glance, a set of official links, and a few related creators in case this one is not quite what you were after.`,
      (s) => `On ${s.platform}, ${s.name} posts as @${s.handle}. This entry was added in ${s.listedSince} and is rechecked on a regular schedule; what you read here reflects the account as it stood in ${s.verifiedOn}.`,
      (s) => `You have reached the profile page for ${s.name}, a ${s.platform} creator using the handle @${s.handle}. We do not host any of the content: this page describes the account and points you to it, nothing more.`,
      (s) => `${s.name} (@${s.handle}) is one of the creators in this index, listed under ${s.platform}. The paragraphs below are written from the record we hold, so they change when the account changes and stay put when it does not.`,
    ],

    location: [
      (s) => `The account is based in ${s.place}. Location is one of the first things people search for, so we keep it on the record; if you are looking for creators near you, the city and category hubs linked from this page group everything we list by area.`,
      (s) => `${s.name} is located in ${s.place}, according to the account details we verified. That puts this creator in the same regional listings as everyone else from the area, which you can browse through the hub links further down the page.`,
      (s) => `Home base for this account is ${s.place}. We list the location because it is genuinely useful for local searches, not for anything else: the page links out to the official account and does not reveal any private address.`,
      (s) => `If a local creator is what you are after, ${s.name} is based in ${s.place}. The regional hub for that area lists the other accounts we have verified there, sorted by activity, so it is a good place to continue if this profile is close but not quite right.`,
      (s) => `${s.place} is where this creator is based. Location is drawn from the account's own public details and is only updated when we recheck the record, so a recent move might not show here until the next verification pass.`,
      (s) => `This is a ${s.place}-based account. We group creators by city and country across the directory, and ${s.name} appears in the listing for that area alongside every other verified profile we hold from there.`,
      (s) => `${s.name} operates from ${s.place}. Being able to filter by location is the main reason most people use a directory instead of the platform's own search, which is exactly why every verified profile here carries a city or country when we can confirm one.`,
      (s) => `As far as location goes, the account belongs to ${s.place}. Regional listings on this site are built from the same records, so if you arrived from a city page, this profile is there because of this field, not because of a guess.`,
      (s) => `The creator behind @${s.handle} is based in ${s.place}. Where an account states a city we record it as given; where it only states a country, we record the country and leave the rest blank rather than fill it in.`,
      (s) => `Location on record: ${s.place}. That detail links this profile to the local hub for the area, where you will find similar accounts from the same region, along with the category combinations that have enough creators to be worth a page of their own.`,
      (s) => `You will find ${s.name} in the ${s.place} section of the directory. That listing is refreshed on the same schedule as this page, so the count of local creators you see there reflects the current index rather than a stale snapshot.`,
      (s) => `${s.name} lists ${s.place} as home. Local searches are a large share of how people find creators, so the location field is checked with the same care as the links: if it is on this page, it matched the account at the time of verification.`,
    ],

    languages: [
      (s) => `The account communicates in ${s.languageList}. That matters more than it sounds: captions, messages and any custom content will be in the languages the creator actually uses, so a match here saves you from a page you cannot really follow.`,
      (s) => `Content and messaging from this creator are in ${s.languageList}. We record languages because subscribers ask about them constantly, and because the platform's own search cannot filter on this at all.`,
      (s) => `${s.name} posts and replies in ${s.languageList}. If you prefer a creator you can message in your own language, the language filter on the listing pages uses exactly this field, so what you see here is what the filter sees.`,
      (s) => `Languages on this profile: ${s.languageList}. This comes from the account's own details and from what we could see on the public page, and it is one of the fields that has to be present before we consider a listing complete.`,
      (s) => `You can expect ${s.languageList} on this account, for both posts and direct messages. Language is a practical filter rather than a cosmetic one, which is why it sits in the data table on this page instead of being buried in a bio.`,
      (s) => `This creator works in ${s.languageList}. Across the directory, language is one of the three or four details that most changes whether a subscription turns out to be worth it, so we keep it visible and keep it accurate.`,
      (s) => `Messages and captions from @${s.handle} are written in ${s.languageList}. If that does not match what you need, the related creators at the bottom of this page are chosen partly by shared language, so one of them may fit better.`,
      (s) => `The creator's languages are ${s.languageList}. We do not infer this from location; it is recorded separately, so a creator based in one country but posting in another language will show the language they actually use.`,
      (s) => `Expect ${s.languageList} on this page. For creators who use more than one language, the first listed is usually the main one for posts, with the others used in replies and custom requests.`,
      (s) => `${s.name} is listed as posting in ${s.languageList}. Where possible we confirm this against the public feed rather than trusting a profile field alone, since language is a detail that people rely on when choosing who to follow.`,
      (s) => `Language is worth checking before subscribing, and here it is ${s.languageList}. This is stored as a plain fact on the record, the same way city and content style are, so the listing pages can sort and filter on it.`,
      (s) => `Communication on this account happens in ${s.languageList}. It is a small field with an outsized effect on whether the subscription feels personal, and it is one of the reasons we list creators individually rather than as a flat list of names.`,
    ],

    style: [
      (s) => `In terms of style, this account is tagged ${s.tagList}. Tags come from a fixed list that we maintain ourselves, so the same word means the same thing on every profile here, and each one links to a category page with more creators like this.`,
      (s) => `The content leans toward ${s.tagList}. Those are the categories we assigned after looking at the public feed, not the creator's own hashtags, which keeps the category pages consistent from one profile to the next.`,
      (s) => `${s.name} is filed under ${s.tagList}. Every tag on this site is a real category with its own listing, so if ${s.firstTag} is the part that caught your eye, that category hub is the quickest route to more accounts in the same vein.`,
      (s) => `Categories for this profile: ${s.tagList}. We limit tags to a short, curated set on purpose; a directory with hundreds of vague tags is no better than the platform's own search, which is what you came here to avoid.`,
      (s) => `Style-wise, expect ${s.tagList}. Tags describe the overall direction of the account rather than any single post, so treat them as a guide to what most of the feed looks like, not as a promise about every upload.`,
      (s) => `This creator's content is best described as ${s.tagList}. The tags are assigned by us and reviewed when the record is rechecked, which is also when new categories get added if the account has changed direction.`,
      (s) => `Tagged as ${s.tagList}, this account sits in a specific corner of the directory. The category pages for each of those tags show how many other verified creators share the label, and how many of them are in the same city.`,
      (s) => `The public feed places ${s.name} in the ${s.tagList} categories. If you have been browsing by category, this is the profile's connection to those pages; the combination of category and city is what most of our long-tail listings are built on.`,
      (s) => `For content style, the record says ${s.tagList}. We would rather list a few accurate tags than a long list of loose ones, so an account normally carries between two and four, chosen from the same fixed vocabulary as every other profile.`,
      (s) => `${s.firstTag} is the leading category here, with the full tag set being ${s.tagList}. Category assignments are part of the verification pass, so they reflect what the account was actually posting when we last checked.`,
      (s) => `Content categories on this profile: ${s.tagList}. These are editorial labels applied by us, and the same labels are used across all six language editions of the directory, so a category page in one language lists the same creators as its counterpart in another.`,
      (s) => `If you want a quick read on the feed, the tags are ${s.tagList}. They decide which category and category-by-city listings this profile appears in, which is also how most visitors arrive at this page in the first place.`,
    ],

    links: [
      (s) => `${s.name} currently offers ${s.linkPhrase}. ${s.linkDetail} Every link on this page points to the creator's official ${s.platform} page, opens in a new tab, and was checked when the record was last verified.`,
      (s) => `The links available right now are ${s.linkPhrase}. ${s.linkDetail} We only list link types the account actually has; if a type is missing here, it is because the creator does not offer it, not because we left it out.`,
      (s) => `In terms of access, this account provides ${s.linkPhrase}. ${s.linkDetail} We do not run any of these pages ourselves, and nothing is hosted here: each button hands you over to the official page and that is where any decision gets made.`,
      (s) => `You can reach the account through ${s.linkPhrase}. ${s.linkDetail} Link types are one of the fields that changes most often, so they are rechecked on every verification pass and the buttons above reflect the latest state we know of.`,
      (s) => `Ways in: ${s.linkPhrase}. ${s.linkDetail} Each of the buttons above is a direct link to the official ${s.platform} page, marked as sponsored and set to open separately, so nothing about the click is hidden from you or from search engines.`,
      (s) => `Access options on record for ${s.name} are ${s.linkPhrase}. ${s.linkDetail} If a link stops working between checks, the removal and contact pages in the footer are the fastest way to tell us, and the record is corrected on the next rebuild.`,
      (s) => `This creator makes ${s.linkPhrase} available. ${s.linkDetail} We describe link types in plain words rather than the platform's own labels, so a free page here always means the same thing it means on every other profile in the directory.`,
      (s) => `Right now the account offers ${s.linkPhrase}. ${s.linkDetail} The distinction between free, trial and paid access is explained in full on the free and trial hubs, both of which list every verified creator that offers that type.`,
      (s) => `What you get is ${s.linkPhrase}. ${s.linkDetail} Nothing on this site asks for a login or a payment; that all happens on the official page, which is the only place it should.`,
      (s) => `Available from this profile: ${s.linkPhrase}. ${s.linkDetail} Link availability is part of the completeness score that decides whether a profile is listed prominently, so accounts with working links tend to appear higher in the hubs.`,
      (s) => `The official routes to this account are ${s.linkPhrase}. ${s.linkDetail} We verified each of them in ${s.verifiedOn}; if you find one that no longer resolves, it will be dropped from the page once the next check confirms it.`,
      (s) => `For getting in, ${s.name} provides ${s.linkPhrase}. ${s.linkDetail} Every outbound button carries the same attributes and the same warning: it leads off this site, to a page we do not control, where the platform's own terms apply.`,
    ],

    socials: [
      (s) => `Beyond ${s.platform}, ${s.name} is also on ${s.socialList}. Social links are listed as plain, no-follow links to the creator's own public accounts, which is often the quickest way to see recent activity before you click through to the main page.`,
      (s) => `You can also find this creator on ${s.socialList}. We include social accounts because they are the easiest way to confirm that a profile is real and active; a ${s.platform} page with matching, live socials is a good sign.`,
      (s) => `Off-platform, the account links to ${s.socialList}. Those profiles are public and belong to the creator; we list them as-is and do not embed anything from them on this page.`,
      (s) => `${s.name} keeps public accounts on ${s.socialList} as well. If you want a feel for the creator's posting rhythm without subscribing to anything, the socials are where to look first.`,
      (s) => `Socials on record: ${s.socialList}. Social links count toward the completeness score that decides how prominently a profile is listed, so accounts that have kept theirs current tend to sit higher in the hubs.`,
      (s) => `In addition to the main page, this creator is active on ${s.socialList}. Each social link opens the creator's own public profile in a new tab; we do not track the click and there is nothing between you and the destination.`,
      (s) => `This profile also lists ${s.socialList}. Those are useful as a second opinion: if the social accounts are posting regularly, the main page usually is too, and they let you check without spending anything.`,
      (s) => `The creator's other public homes are ${s.socialList}. We check that these still resolve when the record is verified, and drop any that go dead so the list on this page stays honest.`,
      (s) => `${s.name} can also be followed on ${s.socialList}. Social profiles are listed for verification and convenience only; the directory does not scrape or republish their content.`,
      (s) => `Public social accounts for this creator include ${s.socialList}. They are linked directly, without redirects, so what you see in the address bar after clicking is the real destination.`,
      (s) => `As well as the ${s.platform} account, ${s.name} is present on ${s.socialList}. Social links are one of the fields that separates a full profile from a thin one here, and this account has them.`,
      (s) => `You will also find @${s.handle} on ${s.socialList}. Those accounts are the creator's own, and they are linked here so you can confirm the person behind the page before committing to a subscription.`,
    ],

    activity: [
      (s) => `The account ${s.activityPhrase}, in ${s.verifiedOn}. It has been listed here for ${s.tenurePhrase}, since ${s.listedSince}, and every profile in the directory is rechecked on a rolling schedule rather than left to age.`,
      (s) => `Activity status: the account ${s.activityPhrase}. That check was made in ${s.verifiedOn}; the record itself dates from ${s.listedSince}, which makes this a listing of ${s.tenurePhrase} standing.`,
      (s) => `When we last verified the record in ${s.verifiedOn}, the account ${s.activityPhrase}. Activity is recorded as a signal, not a promise, because creators post on their own schedule and the platform does not publish precise timestamps.`,
      (s) => `As of ${s.verifiedOn}, this account ${s.activityPhrase}. It joined the index in ${s.listedSince}, so the record has ${s.tenurePhrase} of history behind it, and each recheck either confirms the details or updates them.`,
      (s) => `This creator ${s.activityPhrase}. We verified that in ${s.verifiedOn}, and the listing has been maintained for ${s.tenurePhrase}; if a later check finds the account gone, the page is withdrawn rather than left up.`,
      (s) => `Freshness matters, so here is where the record stands: the account ${s.activityPhrase}, and the last full check was in ${s.verifiedOn}. The profile has been in the directory since ${s.listedSince}.`,
      (s) => `Last verification: ${s.verifiedOn}, at which point the account ${s.activityPhrase}. The listing has been live for ${s.tenurePhrase}; a page that has been rechecked repeatedly is a better sign than a new one that has not.`,
      (s) => `On the activity side, the account ${s.activityPhrase} as of ${s.verifiedOn}. We add the date to every profile so you can judge how current the details are for yourself, instead of taking a vague "updated recently" on trust.`,
      (s) => `This record was added in ${s.listedSince} and last confirmed in ${s.verifiedOn}, when the account ${s.activityPhrase}. Nothing on the page is older than that check, and the check is repeated on a regular schedule.`,
      (s) => `Status at the last check (${s.verifiedOn}): the account ${s.activityPhrase}. With ${s.tenurePhrase} in the index, this is an established listing rather than a fresh one, which usually means the details have been confirmed more than once.`,
      (s) => `The account ${s.activityPhrase}, which we recorded in ${s.verifiedOn}. A listing of ${s.tenurePhrase}, dating from ${s.listedSince}, has typically been through several verification passes, and this page reflects the most recent one.`,
      (s) => `Our most recent check, in ${s.verifiedOn}, found that the account ${s.activityPhrase}. Activity is one of the few fields that changes on its own between checks, so read it as the state at that date rather than as a live indicator.`,
    ],

    closing: [
      (s) => `If ${s.name} looks like a match, use the official links above; they go straight to the ${s.platform} page. If not, the related creators further down are picked by shared city, tags and language, so they are usually close.`,
      (s) => `To follow ${s.name}, click through to the official ${s.platform} page using any of the buttons on this page. Everything else here, from the data table to the related profiles, exists to help you decide whether that click is worth it.`,
      (s) => `That is the full record for @${s.handle}. Nothing is hosted on this site, so the next step is always the same: open the official page, decide there, and come back to the hubs if you want to keep browsing.`,
      (s) => `This directory exists to get you to the right official page quickly. For ${s.name} that means the ${s.platform} links above; for everyone else, the city, category and free-page hubs linked throughout this page.`,
      (s) => `One last note: creators can ask to have a page like this one removed at any time, and the removal link in the footer explains how. Otherwise, the official links above are the way to reach ${s.name} directly.`,
      (s) => `Use the buttons above to visit ${s.name} on ${s.platform}. The related creators below were chosen by the same fields you have just read about, so if this one is nearly right, one of those probably is.`,
      (s) => `Everything on this page is a summary; the real thing is one click away on ${s.platform}. If you came here from a hub page, the breadcrumb at the top takes you back to the listing you started from.`,
      (s) => `For ${s.name}, the official page is where the content is, and the buttons above take you there without a detour. This entry will be rechecked on schedule, and the details will be corrected if anything has changed.`,
      (s) => `That covers what we know about @${s.handle}. The links are official, the details are verified, and the rest is up to you; if you are still undecided, the profiles under related creators are the nearest matches in the index.`,
      (s) => `Ready to look at the account itself? The ${s.platform} links above are the official ones. Prefer to keep browsing? The category and city pages for this profile list every other verified creator in the same corner of the directory.`,
      (s) => `This is the end of the record for ${s.name}. We keep these pages short on purpose: enough to decide, and a direct route to the official page once you have. The hubs in the footer cover everything else.`,
      (s) => `Whatever you decide about ${s.name}, the official ${s.platform} links above are the only ones we list, and they are checked before every rebuild. Related creators follow below for anyone who wants a second option.`,
    ],
  },
};
