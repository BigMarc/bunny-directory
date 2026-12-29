// English copy deck for the uniqueness engine. Authored, not generated.
// Tone (prompts/10-en.md): plain, factual, second person; trust over enthusiasm.
// Only what the record holds may be stated: no "verified", no "checked", no activity status, no origin story for a field (PLAN.md §4).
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

  properTags: ['asian', 'latina'],
  linkLabels: { free: 'a free page', trial: 'a trial', vip: 'a paid page' },

  linkDetail: {
    free: 'A free label refers to the subscription. Check for a separate price on individual posts or messages.',
    trial: 'A trial is temporary. Check whether you qualify, when access ends and what happens next.',
    vip: 'Only a paid page is listed. Check the price and billing period on the platform.',
    'free+trial': 'Check which offer is free to follow and which one gives you temporary access. The trial may have closed.',
    'free+vip': 'The free page costs nothing to follow and the paid page has its own price if both offers still apply.',
    'trial+vip': 'The trial may have ended even if the paid page is still available. Check which offer you are about to accept.',
    'free+trial+vip': 'Look for a zero subscription price on the free page, an end date on the trial and a billing period on the paid page.',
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
      (s) => `${s.name} is listed on ${s.platform} as @${s.handle}. This page puts the facts from the entry in one place. Compare the access labels with the terms you see on the official page.`,
      (s) => `This entry lists ${s.name} under @${s.handle} on ${s.platform}. The first date on record is ${s.listedSince}. Look in the table for the entry date and a separate date for the last link check.`,
      (s) => `@${s.handle} is the ${s.platform} handle listed for ${s.name}. Check that the account name and platform both match the page you intended to visit before you look at any subscription terms.`,
      (s) => `We list ${s.name} on ${s.platform} under @${s.handle}. A display name can be shared by more than one account. Check the handle character by character before you decide whether to subscribe.`,
      (s) => `Looking for ${s.name} on ${s.platform}? The handle on record is @${s.handle}. This entry describes the types of access listed. Only the platform can show the price that applies to your account.`,
      (s) => `The ${s.platform} handle on record for ${s.name} is @${s.handle}. The first date on record is ${s.listedSince}. Some details can be missing or withheld, including a city or a photo.`,
      (s) => `The handle listed for ${s.name} on ${s.platform} is @${s.handle}. Look at the access labels first. If you have a particular post in mind, check whether the subscription actually includes it.`,
      (s) => `Here is the directory entry for ${s.name}, listed on ${s.platform} as @${s.handle}. The entry is dated ${s.verifiedOn}. If the price you see today differs from what you expected, pause before confirming.`,
      (s) => `${s.name} is listed here as @${s.handle} on ${s.platform}. Use the handle to compare this entry with an offer you have seen elsewhere. A matching photo alone can lead you to the wrong page.`,
      (s) => `We list ${s.name} as @${s.handle} on ${s.platform}. The dates on record run from ${s.listedSince} to ${s.verifiedOn}. A deadline for claiming a trial or cancelling a subscription would be a separate date.`,
      (s) => `This entry covers ${s.name}, listed on ${s.platform} as @${s.handle}. You can compare the recorded details here without signing in. Check the current offer on the platform before agreeing to any payment.`,
      (s) => `${s.name} (@${s.handle}) is listed on ${s.platform}. Read the access labels alongside any terms you see there. A link can still lead to the right account after the original offer has ended.`,
    ],

    location: [
      (s) => `The place on record is ${s.place}. It is shown because the creator agreed to that. A city or a country is all this site ever shows, and there is no address or meeting point behind it.`,
      (s) => `${s.name} is listed under ${s.place}. That detail came with the entry and the creator allowed us to show it. If no city was allowed, a page like this one shows the country or leaves the line out.`,
      (s) => `${s.place} is the location in this entry. It helps people who look for creators from a certain area, and it says nothing more exact than that. Please do not use it to try to find anyone in person.`,
      (s) => `This account is filed under ${s.place}. Use the location to narrow your search. If an offer has a deadline, check which time zone the platform gives instead of guessing from the location here.`,
      (s) => `For ${s.name}, the entry names ${s.place}. We keep the location and language fields separate. If you need a particular language, look for it in the account description or in any captions you can read.`,
      (s) => `The location on this page is ${s.place}. It is a rough detail by design. Anyone who claims to know more than that about a creator, or offers to sell it, is not someone you should deal with.`,
      (s) => `${s.name} appears in this directory with ${s.place} as the location. Showing a city is a choice that belongs to the creator, and it can be taken back at any time with a short message to us.`,
      (s) => `${s.place} is where this account is listed. If you are comparing prices, check the currency beside each amount on the platform. You cannot tell which currency you would pay in from the location here.`,
      (s) => `If the area matters to you, this entry says ${s.place}. That tells you little about which offers you can claim from where you live. Check any eligibility limits with the platform before subscribing.`,
      (s) => `The entry for @${s.handle} gives ${s.place} as the location. We write down what the creator gave us, and when only a country is known, only the country is shown. Empty is better than wrong.`,
      (s) => `On location, the record says ${s.place}. That is as exact as it gets on this site. It is meant for browsing and for nothing else, and the creator can have it removed without giving a reason.`,
      (s) => `${s.name} is listed under ${s.place}. A location can help you narrow a search, but it does not tell you where a creator is now. Respect the creator’s privacy and keep contact on the platform.`,
    ],

    languages: [
      (s) => `We list ${s.languageList} for this account. If you want to understand a particular video, check the description for the spoken language and any subtitles before you decide whether to pay for it.`,
      (s) => `${s.name} is listed with ${s.languageList}. If you hope to chat, check whether the account offers messages, in which language and at what cost. A language label cannot promise you a reply.`,
      (s) => `Language on record: ${s.languageList}. We never work this out from the location, because plenty of creators live in one country and post for people in another. The line only shows what the entry says.`,
      (s) => `The language entry for @${s.handle} says ${s.languageList}. If that matters to you, read a caption or two on the official page if you can. A listing cannot promise a reply in a particular language.`,
      (s) => `The creator is listed with ${s.languageList}. When more than one language appears, the order has no special meaning. Check any public description before paying for posts or messages.`,
      (s) => `The account lists ${s.languageList}. If you are interested in a particular post or conversation, check which language it uses before buying it. The language line here describes the account as a whole.`,
      (s) => `The languages on record for @${s.handle} are ${s.languageList}. A shared language is one of the details we use to pick related entries. The languages used for individual messages can vary.`,
      (s) => `The language entry for @${s.handle} lists ${s.languageList}. Check the wording on any offer you are considering. If the renewal or cancellation terms are unclear to you, ask the platform before you accept.`,
      (s) => `We list ${s.languageList} for ${s.name}. A single caption in another language need not mean the entry is wrong. If you spot a mistake, send the directory page address and the field to correct.`,
      (s) => `The account is listed with ${s.languageList}. It is a plain fact and we leave it at that, because no directory can tell you how fast or how often a creator will answer in any language.`,
      (s) => `The language line reads ${s.languageList}. A creator might use a different language for captions, videos and replies. Check any public previews before you pay for a particular post.`,
      (s) => `This entry names ${s.languageList}. If the language you want is missing, we cannot tell whether the creator uses it. A city or country alone is no guide to the language of a post.`,
    ],

    style: [
      (s) => `The categories for this account are ${s.tagList}. They describe the account as a whole. If you came for a particular post, check its description and whether it costs extra before you follow.`,
      (s) => `${s.name} is filed under ${s.tagList}. If ${s.firstTag} is what brought you here, look at any description on the platform before subscribing. A category cannot tell you how often a particular topic comes up.`,
      (s) => `Categories on record: ${s.tagList}. The list of possible labels is short on purpose. A long cloud of loose tags helps nobody, and a handful of clear ones is enough to tell two accounts apart at a glance.`,
      (s) => `This account carries the labels ${s.tagList}. Treat them as a rough guide. If the official page has a public description or a preview, use it to decide whether the account fits what you had in mind.`,
      (s) => `For style, the entry says ${s.tagList}. Labels like these are how this site connects similar creators with each other, and they decide which category pages the account shows up on. They are not a rating.`,
      (s) => `The labels ${s.tagList} describe this account. If one of them does not fit, the creator can have it changed with a short message, and the category pages follow the next time the site is built.`,
      (s) => `${s.tagList}: those are the categories in this entry. Every one of them is a neutral description. Nothing on this site ranks creators by looks, and the order of the labels does not mean anything either.`,
      (s) => `In this directory ${s.name} belongs to ${s.tagList}. Two accounts in the same category can have different subscription terms. Compare the cost of following each one and check what that price covers.`,
      (s) => `The entry sorts @${s.handle} into ${s.tagList}. If you follow a category link, check the access labels on each entry separately. Sharing a category does not mean the same offer applies across accounts.`,
      (s) => `What kind of page is it? The entry says ${s.tagList}. That is enough to decide whether a closer look is worth your time, and the closer look itself happens on the official page, not here.`,
      (s) => `${s.firstTag} is the first label in this entry, and the full set is ${s.tagList}. The labels are the same on every page of this directory, so a category page always collects accounts that were sorted in the same way.`,
      (s) => `On content, the record shows ${s.tagList}. We keep the wording plain because this is a directory for adults that people also open on a phone in public. Details belong on the page of the creator.`,
    ],

    links: [
      (s) => `The entry for ${s.name} lists ${s.linkPhrase}. ${s.linkDetail} Check the price on ${s.platform} before you join. This site never asks you to enter a card number or password.`,
      (s) => `The entry lists ${s.linkPhrase}. ${s.linkDetail} If a type is missing, we have no eligible link for it. A recent link check does not guarantee that an offer is still open.`,
      (s) => `We have ${s.linkPhrase} on record. ${s.linkDetail} Read the price, the renewal line and the cancellation deadline on ${s.platform} before you confirm anything.`,
      (s) => `What does it cost? The entry shows ${s.linkPhrase}. ${s.linkDetail} If you see a discount on the official page, check how long the price lasts and what comes next.`,
      (s) => `The record shows ${s.linkPhrase}. ${s.linkDetail} Before you sign in, check the address in the browser bar. Only enter a ${s.platform} password on the official platform.`,
      (s) => `We list ${s.linkPhrase} for ${s.name}. ${s.linkDetail} If a link no longer works, please tell us through the contact page. Please leave out any private codes or payment details.`,
      (s) => `This entry lists ${s.linkPhrase}. ${s.linkDetail} If the platform shows a different offer, stop before paying and check the account name and the terms again.`,
      (s) => `The entry shows ${s.linkPhrase}. ${s.linkDetail} Our guides to free accounts and free trials explain how to check for optional extras, a time limit and a later charge.`,
      (s) => `The access labels here cover ${s.linkPhrase}. ${s.linkDetail} You do not need an account on this directory or anything to install. Leave if another site asks you to download a viewer.`,
      (s) => `In this entry you will find ${s.linkPhrase}. ${s.linkDetail} The table shows the last recorded link check. An unknown date means we have no check date to show.`,
      (s) => `We list ${s.linkPhrase}. ${s.linkDetail} Compare the handle @${s.handle} and the platform address with the page you land on. A copied name or photo can look genuine.`,
      (s) => `The directory lists ${s.linkPhrase} for ${s.name}. ${s.linkDetail} We cannot check your personal eligibility or confirm future charges. Look for an amount due now and a separate renewal amount.`,
    ],

    socials: [
      (s) => `We have ${s.socialList} on record for ${s.name}. You can compare the handles and the platform links there. A matching name on two profiles alone cannot prove who controls either account.`,
      (s) => `The entry also lists ${s.socialList}. If you find a post advertising a trial, check its date and look for a deadline. An old post may still be visible long after the offer ends.`,
      (s) => `Other profiles on record include ${s.socialList}. If another site asks you to sign in, check which account you would be using and whether you want that activity associated with it before you continue.`,
      (s) => `Outside ${s.platform}, the entry lists ${s.socialList}. If you compare handles across sites, look closely at the spelling and punctuation. A familiar photo and a similar display name can appear on different accounts.`,
      (s) => `We also list ${s.socialList}. If a profile link now leads to a different person, leave that page and report the directory entry. Include the name of the network so we can identify the link.`,
      (s) => `We list ${s.socialList} alongside the ${s.platform} account. If a profile is private or unavailable, respect that limit. Avoid sites that ask for sign-in details or a download to show you private posts.`,
      (s) => `The entry also mentions ${s.socialList}. A listed profile is no guarantee that messages are open or that you will get a reply. Keep passwords, payment details and private codes out of conversations.`,
      (s) => `@${s.handle} is listed alongside ${s.socialList}. If a profile there links to ${s.platform}, compare its destination with the handle in this entry. If the names differ and you cannot explain why, pause before paying.`,
      (s) => `We list profiles on ${s.socialList}. Before opening another site on a shared device, check which account is signed in. If you need privacy, consider who can see your browser history or notifications.`,
      (s) => `The entry for ${s.name} also lists ${s.socialList}. If you see a different price there, compare the offer dates and the period each price covers. Confirm the amount on ${s.platform} before you pay.`,
      (s) => `This entry includes ${s.socialList}. If a message there offers a discount in exchange for a direct payment, stop. Check whether the offer appears on the subscription platform before you share any payment details.`,
      (s) => `Public profiles on record: ${s.socialList}. We only list them, we do not copy posts or pictures from them, and the creator decides which of them appear here and which of them stay out.`,
    ],

    activity: [
      (s) => `The first date on record is ${s.listedSince}. The entry date is ${s.verifiedOn}. Neither tells you whether a trial still works, how often the creator posts or how soon a message will get a reply.`,
      (s) => `For ${s.name}, our dates run from ${s.listedSince} to ${s.verifiedOn}. These come from the roster. A date on the entry can reflect a small edit such as a new category. Check prices on the platform before you pay.`,
      (s) => `How current is this entry? The entry is dated ${s.verifiedOn}. Even if the details are recent, check the page for a change of price. Look for a separate date for the last link check.`,
      (s) => `The record for @${s.handle} covers ${s.tenurePhrase}, from ${s.listedSince} to ${s.verifiedOn}. A short gap between those dates tells you little about how long this account has been on ${s.platform}.`,
      (s) => `The entry date of ${s.verifiedOn} is for the record here. Look at the link check separately, then check the price and the renewal terms on ${s.platform} before you decide.`,
      (s) => `We first have a date for @${s.handle} in ${s.listedSince}. To find out whether an offer is still open, check the page on ${s.platform}. A date in this table cannot tell you that.`,
      (s) => `The record dates from ${s.listedSince}, with an entry date of ${s.verifiedOn}. The creator can change the price or remove an offer before any change appears in this directory.`,
      (s) => `The entry for ${s.name} is dated ${s.verifiedOn}. If you see a limited offer on ${s.platform}, look for two separate dates, the day you have to claim it and the day access ends.`,
      (s) => `Our dates for ${s.name} come from the listing. The first, ${s.listedSince}, tells you when our record starts. It gives no indication of the age of the account itself.`,
      (s) => `We have details for ${s.name} from ${s.listedSince}. For a newer offer, check what the platform asks you to pay today and whether another payment is due later.`,
      (s) => `The entry date, ${s.verifiedOn}, can reflect a change to the listing. It does not show when ${s.name} last posted. Only the account on ${s.platform} can show you what is available now.`,
      (s) => `We list ${s.verifiedOn} as the date of the entry. If you have already signed up, look for the next payment in your own ${s.platform} account and check the deadline to cancel there.`,
    ],

    closing: [
      (s) => `If you want to compare ${s.name} with another account, check the price for the same period on both pages. Then add any individual purchases you would want to make on each one.`,
      (s) => `The next step is on ${s.platform}. Open the official page of ${s.name}, look at what you can see for free, and only then decide about paying. Check the terms again if you come back later.`,
      (s) => `If an offer for @${s.handle} asks you to act quickly, take time to check the full price and the date of the next payment. Leave the offer unconfirmed if either is unclear.`,
      (s) => `Before signing in, compare @${s.handle} with the handle on the ${s.platform} page and check the platform address too. Anyone can put the right name on a copy of the sign-in screen.`,
      (s) => `If you spot a mistake in the entry for ${s.name}, use the contact page to tell us which detail looks wrong. For a removal request, use the link at the end of this page.`,
      (s) => `Before you subscribe to ${s.name}, find out how to leave. If the offer renews, make a private note of the cancellation deadline and where to find the subscription settings on ${s.platform}.`,
      (s) => `If you are new to ${s.platform}, read the safety guide for fans before you leave this directory. It shows how to check an address and where to take a question about a payment.`,
      (s) => `If the ${s.platform} page for ${s.name} shows a price where you expected a free subscription, stop. Check whether you opened a paid page or whether a limited offer has ended.`,
      (s) => `Now you know what the entry for @${s.handle} says. If you follow the account, set yourself a limit for extras before you start, because single posts and messages can have a price of their own on any type of page.`,
      (s) => `If you want to compare ${s.name} with another entry, look at the access labels on each one. The free pages list is a useful starting point if you want to avoid a recurring payment.`,
      (s) => `If the offer for ${s.name} has changed, compare the amount due today with the next payment shown to you. An introductory price alone cannot tell you what another month would cost.`,
      (s) => `If a link for ${s.name} leads somewhere unexpected, close the page. Tell us which link you tried and which directory page it was on. Please keep any private codes or payment information to yourself.`,
    ],
  },
};
