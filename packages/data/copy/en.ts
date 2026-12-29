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
    free: 'Following the free page costs nothing, but single posts and messages on it can have a price.',
    trial: 'A trial opens a paid page for a limited time, so check on the platform what happens on the day it ends.',
    vip: 'The paid page has a monthly price, and the entry has no free page for this creator.',
    'free+trial': 'The free page costs nothing to follow, and the trial opens the paid page for a limited time.',
    'free+vip': 'The free page costs nothing to follow, and the paid page is a separate subscription.',
    'trial+vip': 'The trial opens the paid page for a limited time, and the other link is the normal paid subscription.',
    'free+trial+vip': 'The free page costs nothing to follow, the trial opens the paid page for a limited time, and the paid page has a monthly price.',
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
      (s) => `${s.name} is on ${s.platform} as @${s.handle}. This page puts the facts from the entry in one place: what is free, what costs money, and where the official links go. Nothing from the account itself is stored or shown here beyond that.`,
      (s) => `This is the entry for ${s.name}, who posts on ${s.platform} under @${s.handle}. The creator agreed to be listed here. The entry was added in ${s.listedSince}, and the table on this page shows when it last changed.`,
      (s) => `@${s.handle} is the ${s.platform} handle of ${s.name}. One page per creator is the rule here, and each page answers the same questions: is there a free page, is there a trial, and which link is the official one.`,
      (s) => `${s.name} publishes on ${s.platform} as @${s.handle}. This page is the short version of that account. You will find no leaked files and no reposts here, only a summary of what the account offers and links to the official page.`,
      (s) => `Looking for ${s.name} on ${s.platform}? The handle is @${s.handle}. Below you can see what following costs, which details are on record, and which button takes you to the real account instead of a copy of it.`,
      (s) => `The ${s.platform} account of ${s.name} is @${s.handle}. It has been listed here since ${s.listedSince}, with the creator's agreement. The details on this page come from that entry, so a field that is missing was simply not given to us.`,
      (s) => `${s.name} uses the handle @${s.handle} on ${s.platform}. This page does not repeat the bio from the account. It sticks to a few plain facts, such as the link types and the categories, and leaves the rest to the official page.`,
      (s) => `Here is the directory entry for ${s.name}, listed on ${s.platform} as @${s.handle}. The entry last changed in ${s.verifiedOn}. If something on the official page looks different today, trust the official page, because this one only follows it.`,
      (s) => `${s.name} is listed here as @${s.handle} on ${s.platform}. Think of this page as an index card. It holds the basics, a set of official links, and a few similar accounts in case this one is not what you want.`,
      (s) => `On ${s.platform}, ${s.name} posts as @${s.handle}. This entry was added in ${s.listedSince} and last changed in ${s.verifiedOn}. Those two dates tell you how old the details are, so you can judge for yourself how much to rely on them.`,
      (s) => `This page is about ${s.name}, a ${s.platform} creator with the handle @${s.handle}. The content stays on ${s.platform}. What you get here is a description of the account and a direct way to it, without a stop in between.`,
      (s) => `${s.name} (@${s.handle}) is one of the ${s.platform} creators in this directory. The text below is written from the entry we hold, so it changes when the entry changes and stays the same when nothing has happened.`,
    ],

    location: [
      (s) => `The place on record is ${s.place}. It is shown because the creator agreed to that. A city or a country is all this site ever shows, and there is no address or meeting point behind it.`,
      (s) => `${s.name} is listed under ${s.place}. That detail came with the entry and the creator allowed us to show it. If no city was allowed, a page like this one shows the country or leaves the line out.`,
      (s) => `${s.place} is the location in this entry. It helps people who look for creators from a certain area, and it says nothing more exact than that. Please do not use it to try to find anyone in person.`,
      (s) => `This account is filed under ${s.place}. Creators from the same area are grouped on their own pages once there are enough of them, so the location on this page is also the way to similar accounts nearby.`,
      (s) => `For ${s.name}, the entry names ${s.place}. Locations are never guessed from language or pictures here. If the creator moves and tells us, the line changes, and the date of the last change moves with it.`,
      (s) => `The location on this page is ${s.place}. It is a rough detail by design. Anyone who claims to know more than that about a creator, or offers to sell it, is not someone you should deal with.`,
      (s) => `${s.name} appears in this directory with ${s.place} as the location. Showing a city is a choice that belongs to the creator, and it can be taken back at any time with a short message to us.`,
      (s) => `${s.place} is where this account is listed. The big platforms do not sort creators by area for you, which is why a line like this is useful, and also why it needs the creator's permission first.`,
      (s) => `If the area matters to you, this entry says ${s.place}. You can move from here to other creators listed for the same place through the location link in the table, as long as there are any others.`,
      (s) => `The entry for @${s.handle} gives ${s.place} as the location. We write down what the creator gave us, and when only a country is known, only the country is shown. Empty is better than wrong.`,
      (s) => `On location, the record says ${s.place}. That is as exact as it gets on this site. It is meant for browsing and for nothing else, and the creator can have it removed without giving a reason.`,
      (s) => `${s.name} is one of the creators listed for ${s.place}. Whether a page for that place shows up in search depends on how many creators are listed there, and small groups are only for people already on this site.`,
    ],

    languages: [
      (s) => `The languages in this entry are ${s.languageList}. That is worth a look before you follow, because captions and messages are most of what you get on many pages, and they only help if you can read them.`,
      (s) => `${s.name} is listed with ${s.languageList}. If you want to write messages and get an answer you understand, this line matters more than most of the others on the page, including the price of the subscription.`,
      (s) => `Language on record: ${s.languageList}. We never work this out from the location, because plenty of creators live in one country and post for people in another. The line only shows what the entry says.`,
      (s) => `You can expect ${s.languageList} from this account, going by the entry. If you speak something else, you can still follow, but look at a few free posts first to see how much of the page is text.`,
      (s) => `This creator is listed as using ${s.languageList}. When more than one language is given, the order has no special meaning. The free posts on the official page will quickly show you which one is used most.`,
      (s) => `For languages, the entry says ${s.languageList}. It is a small detail that saves people a disappointing month. Paying for a page whose messages you cannot read is a common and very avoidable mistake.`,
      (s) => `Messages and captions on @${s.handle} are listed as ${s.languageList}. The similar accounts at the end of this page are partly chosen by shared language, so one of them may suit you better if this does not match.`,
      (s) => `${s.languageList}: that is what the entry gives for language. The names of the languages are shown in full in the table on this page, together with the other details we have on record for the account.`,
      (s) => `According to the entry, ${s.name} uses ${s.languageList}. If the official page shows something else, the entry is out of date. Tell us through the contact page and we will put it right.`,
      (s) => `The account is listed with ${s.languageList}. It is a plain fact and we leave it at that, because no directory can tell you how fast or how often a creator will answer in any language.`,
      (s) => `On this page the language line reads ${s.languageList}. Check it against the first few posts you can see for free. If they match, you know that the messages will probably work for you as well.`,
      (s) => `This entry names ${s.languageList}. Creators can change this at any time by writing to us, for example when they start a second page for another audience or stop answering in one of the languages.`,
    ],

    style: [
      (s) => `The categories for this account are ${s.tagList}. They come from a fixed list of 22 labels, so a word means the same on every page here. They describe the account as a whole and make no promise about single posts.`,
      (s) => `${s.name} is filed under ${s.tagList}. Each label has its own page with more creators who carry it. If ${s.firstTag} is what brought you here, that page is the fastest way to see similar accounts.`,
      (s) => `Categories on record: ${s.tagList}. The list of possible labels is short on purpose. A long cloud of loose tags helps nobody, and a handful of clear ones is enough to tell two accounts apart at a glance.`,
      (s) => `This account carries the labels ${s.tagList}. Treat them as a rough direction. The free posts and the preview on the official page tell you far more about the style than any label in a directory can.`,
      (s) => `For style, the entry says ${s.tagList}. Labels like these are how this site connects similar creators with each other, and they decide which category pages the account shows up on. They are not a rating.`,
      (s) => `The labels ${s.tagList} describe this account. If one of them does not fit, the creator can have it changed with a short message, and the category pages follow the next time the site is built.`,
      (s) => `${s.tagList}: those are the categories in this entry. Every one of them is a neutral description. Nothing on this site ranks creators by looks, and the order of the labels does not mean anything either.`,
      (s) => `In this directory ${s.name} belongs to ${s.tagList}. You can follow each label from the table to a page with other creators, and go on from there if this account turns out not to be the right one.`,
      (s) => `The entry sorts @${s.handle} into ${s.tagList}. An account usually has between two and four labels. When there are fewer, it is because nothing else was given, and we would sooner leave a gap than fill it with a guess.`,
      (s) => `What kind of page is it? The entry says ${s.tagList}. That is enough to decide whether a closer look is worth your time, and the closer look itself happens on the official page, not here.`,
      (s) => `${s.firstTag} is the first label in this entry, and the full set is ${s.tagList}. The labels are the same on every page of this directory, so a category page always collects accounts that were sorted in the same way.`,
      (s) => `On content, the record shows ${s.tagList}. We keep the wording plain because this is a directory for adults that people also open on a phone in public. Details belong on the page of the creator.`,
    ],

    links: [
      (s) => `${s.name} offers ${s.linkPhrase}. ${s.linkDetail} The buttons on this page lead straight to ${s.platform}, and any payment happens there. This site never asks for your card or your login.`,
      (s) => `The entry lists ${s.linkPhrase}. ${s.linkDetail} If a type is missing, we have no working link for it. That includes trial links nobody has opened in the last 30 days, because those are hidden.`,
      (s) => `You can get to this account through ${s.linkPhrase}. ${s.linkDetail} Before you confirm anything on ${s.platform}, read the price and the renewal line once more. That screen counts, and this page does not.`,
      (s) => `What does it cost? The entry shows ${s.linkPhrase}. ${s.linkDetail} A creator can change prices at any moment and we only learn about it later, so look at the official page before you decide.`,
      (s) => `Ways in: ${s.linkPhrase}. ${s.linkDetail} Each button is a direct link to the official page. If you end up on a site that wants your ${s.platform} password, you are in the wrong place.`,
      (s) => `On record for ${s.name}: ${s.linkPhrase}. ${s.linkDetail} If a link does not work any more, please tell us through the contact page. A dead link is removed as soon as we know about it.`,
      (s) => `This creator has ${s.linkPhrase}. ${s.linkDetail} We use the same three words on every page here, so a free page always means the same thing, whichever creator you happen to be looking at.`,
      (s) => `Right now the entry holds ${s.linkPhrase}. ${s.linkDetail} The difference between the three types is explained on the pages about free accounts and free trials, with the parts that usually cost money.`,
      (s) => `Access comes as ${s.linkPhrase}. ${s.linkDetail} You do not need an account on this site and there is nothing to install. Anyone who asks you to download a file to see this creator is not honest.`,
      (s) => `In this entry you will find ${s.linkPhrase}. ${s.linkDetail} When someone last opened the links, the table on this page shows the month. No month in the table means that nobody has checked them yet.`,
      (s) => `The official routes to this account are ${s.linkPhrase}. ${s.linkDetail} They were given to us with the entry. Copies of creator accounts exist, so compare the handle @${s.handle} with the page you land on.`,
      (s) => `To follow ${s.name}, use ${s.linkPhrase}. ${s.linkDetail} All links are marked as outgoing links for search engines, they open in a new tab, and this site does not record that you clicked them.`,
    ],

    socials: [
      (s) => `${s.name} also has public profiles on ${s.socialList}. They are handy for one check above all: a real creator links to the same ${s.platform} account there. If the links do not match, be careful.`,
      (s) => `Other public accounts in this entry: ${s.socialList}. They cost nothing to look at, and they show how often the creator posts and in what tone, before you decide about following on ${s.platform}.`,
      (s) => `You can find the creator on ${s.socialList} too. The links go to the public profiles themselves. Nothing from those networks is loaded on this page, so they do not learn that you were here.`,
      (s) => `Outside ${s.platform}, the entry lists ${s.socialList}. We add these links so that you can compare handles. Fake profiles often copy a name and a photo but have a different link in the bio.`,
      (s) => `${s.socialList}: these profiles belong to the entry as well. If one of them has been closed or renamed, tell us and the link goes. An old profile link is an easy thing for a copycat to take over.`,
      (s) => `For a first impression without paying, there is ${s.socialList}. A few minutes there will tell you more about the person and the tone of the page than a list of facts like this one ever could.`,
      (s) => `The creator can also be reached on ${s.socialList}. Please keep in mind that messages there are private and public life at once, and that asking for free content in the comments is a quick way to get blocked.`,
      (s) => `@${s.handle} is linked with ${s.socialList} in this entry. When the handle on another network is a little different, look for the ${s.platform} link in that profile. It should lead to the same account as the button here.`,
      (s) => `There are also links to ${s.socialList}. They are normal outgoing links without any tracking. They open the public profile directly, and this site does not know whether you followed one, so use them as you like.`,
      (s) => `Beside the ${s.platform} account, ${s.name} keeps ${s.socialList}. A profile with older posts and a matching link is a good sign that this is the right account and not a copy made last week.`,
      (s) => `This entry includes ${s.socialList}. If you are not sure whether an account is genuine, start there: look for the oldest posts, compare the photos, and check where the link in the bio takes you.`,
      (s) => `Public profiles on record: ${s.socialList}. We only list them, we do not copy posts or pictures from them, and the creator decides which of them appear here and which of them stay out.`,
    ],

    activity: [
      (s) => `This entry was added in ${s.listedSince} and last changed in ${s.verifiedOn}. Those are the only two dates we can vouch for. We do not show whether an account is online, because we have no reliable way to know that.`,
      (s) => `The listing has been here for ${s.tenurePhrase}, since ${s.listedSince}. The last change to it was in ${s.verifiedOn}. A change can be small, such as a new link, so do not read it as a full review of the account.`,
      (s) => `How current is this? The entry last changed in ${s.verifiedOn}. It has been part of the directory since ${s.listedSince}. For anything that moves fast, such as prices and offers, the official page is the better source.`,
      (s) => `Added in ${s.listedSince}, last changed in ${s.verifiedOn}: that is the history of this entry. We print the dates so that you can weigh the details yourself, and we do not hide it when an entry is old.`,
      (s) => `The details here are as they were in ${s.verifiedOn}, when the entry last changed. ${s.name} has been listed for ${s.tenurePhrase}. If you notice something that is out of date, one line to us is enough.`,
      (s) => `On dates: ${s.name} joined this directory in ${s.listedSince}, and the entry was last changed in ${s.verifiedOn}. Neither date says anything about how often the creator posts. The public posts on the account do.`,
      (s) => `This page has existed since ${s.listedSince}. Its content last changed in ${s.verifiedOn}, and the text you are reading was built from that version. Creators can ask for a change or for removal whenever they like.`,
      (s) => `The entry is ${s.tenurePhrase} old, counted from ${s.listedSince} to the last change in ${s.verifiedOn}. Age alone is no mark of quality here. It only tells you how long the creator has been part of the list.`,
      (s) => `Last change: ${s.verifiedOn}. First listed: ${s.listedSince}. If the official account has been closed since then, the button will show you that, and we would be glad to hear about it so that the entry can go.`,
      (s) => `We last changed this entry in ${s.verifiedOn}. Before that it had been here since ${s.listedSince}. There is no live connection between this site and ${s.platform}, so new posts and new prices do not show up here.`,
      (s) => `Since ${s.listedSince} this account has had a page here, and ${s.verifiedOn} is the month of the latest change. If you compare several creators, look at that second date first, because newer details are safer to rely on.`,
      (s) => `Two dates belong to this entry: ${s.listedSince}, when it was added, and ${s.verifiedOn}, when it last changed. Everything between those two is ${s.tenurePhrase} of being listed, and nothing more should be read into it.`,
    ],

    closing: [
      (s) => `If ${s.name} sounds right, use the official links above. If not, the similar accounts below share a category, a place or a language with this one, and they are a better next step than starting over.`,
      (s) => `The next step is on ${s.platform}. Open the official page of ${s.name}, look at what you can see for free, and only then decide about paying. There is no hurry, and no offer on this site runs out.`,
      (s) => `That is everything on record for @${s.handle}. The posts and pictures are on the official page and stay there. If you came for free content from paid pages, this site cannot help you, and it does not want to.`,
      (s) => `For ${s.name}, the buttons above are the way to go. Keep the handle @${s.handle} in mind when you arrive, because it is the simplest way to be sure that you are on the right page and not on a copy.`,
      (s) => `Creators can have a page like this one changed or removed at any time, and the link for that is at the bottom. Until then, the official links above are the direct way to ${s.name} on ${s.platform}.`,
      (s) => `Use the links above to visit ${s.name}. Should this account not be what you had in mind, the similar creators below are picked by the same details you have just read, and most people find one there.`,
      (s) => `This page is a summary and the account itself is one click away. If you are new to ${s.platform}, read the page about safety for fans on this site first. It takes five minutes and can save you a lot of trouble.`,
      (s) => `The official ${s.platform} page is the place where ${s.name} decides what is free and what is not. Everything written here can only describe that. When the two disagree, believe the official page.`,
      (s) => `Now you know what the entry for @${s.handle} says. If you follow the free page, set yourself a limit for extras before you start, because single messages are where most of the money goes on free pages.`,
      (s) => `Do you want to look around first? The categories in the table lead to more creators like ${s.name}, and the free pages list shows everyone here who can be followed without paying. Both only take a click.`,
      (s) => `This is the end of the entry for ${s.name}. We keep these pages short: enough to decide whether to look, and a direct link for when you do. All other questions are answered by the official page.`,
      (s) => `Whatever you decide about ${s.name}, only use the official links. Pages that promise the same content for nothing are either a trick or stolen material, and in both cases the creator gets nothing.`,
    ],
  },
};
