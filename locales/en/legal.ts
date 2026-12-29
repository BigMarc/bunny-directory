// Trust and legal pages, the safety guide and the pages for creators. Authored HTML, ≥150 words each (gate 10), linked from every footer.
// Only SITE_URL, ORG_NAME, ORG_ADDRESS and CONTACT_EMAIL are read from env. A public build without a name and an address stops
// in organization.ts, so the "preview" sentences below can only appear on this computer.
import type { Site, StaticPage } from '@directory/core/site/types.ts';
import { agencies, managementBody, weights } from './management.ts';
import { slugs } from './slugs.ts';
import { CHECKED_ON, ext, fanslyHelp, h, onlyfansHelp, src } from './sources.ts';

const email = process.env.CONTACT_EMAIL?.trim();
const orgName = process.env.ORG_NAME?.trim();
const orgAddress = process.env.ORG_ADDRESS?.trim();
const contact = email ? `<a href="mailto:${email}">${email}</a>` : `the address on the <a href="${h('contact')}">contact page</a>`;
const contactLine = email ? `<p>Email: <a href="mailto:${email}">${email}</a></p>` : '<p>This is a preview. The contact address is printed here before the site opens.</p>';
const operatorLine = orgName ? `<p>${orgName}${orgAddress ? `, ${orgAddress}` : ''}</p>` : '<p>This is a preview. The name and address of the operator are printed here before the site opens.</p>';
const OURS = 'Bunny Agency and Bambi Agency are our own agencies.';
const changed = `<p class="src">Last changed: ${CHECKED_ON}</p>`;

const WEIGHT_LABELS: Record<string, string> = {
  account_control: 'Account control: who holds the login, the email address and the payout',
  commission_published: 'Commission published: the rate and what it is a share of',
  exit_terms: 'Exit terms: notice, exit fee, commission after you leave',
  commission_level: 'Commission level: a lower share scores higher',
  track_record: 'Track record: company record, founding year, named team',
  transparency: 'Transparency: address, named people, sample contract',
  support: 'Support: response times and a contact person',
  public_reviews: 'Public reviews on other sites',
  payout_terms: 'Payout terms: invoices and refunds',
  onboarding: 'Onboarding: clear first steps',
};

/** One text for people (/facts/) and for tools (/llms.txt), so the two cannot disagree. */
const FACTS: [string, string][] = [
  ['What is this site?', 'A directory of creators with links to their own official pages, and guides that explain what is free on OnlyFans and what is not. It is for adults aged 18 and over.'],
  ['What does “free OnlyFans” mean?', 'Either a free page, which has no monthly price, or a free trial, which opens a paid page for a limited time. Locked posts and paid messages can cost money on both.'],
  ['What does a paid OnlyFans page cost?', 'Between $4.99 and $50 a month, set by the creator (OnlyFans help, checked 29 December 2026). A paid message costs between $3 and $100 (OnlyFans help, checked 29 December 2026).'],
  ['Does a subscription renew?', 'Yes, on OnlyFans, Fansly and Fanvue it renews until you switch that off (help pages of each platform, checked 29 December 2026).'],
  ['Who is listed?', 'Only creators who agreed. A city or a photo is shown only with permission, and a trial link only if it was opened in the last 30 days.'],
  ['Does this site check the ID of creators?', 'No. The platforms do that. OnlyFans asks for an ID document and photos before someone can earn there (OnlyFans terms, checked 29 December 2026).'],
  ['Does this site host content?', 'No videos, no galleries and no leaked content. At most one photo per creator, never an explicit one.'],
  ['Who is behind it?', 'The operator is named on the about page. Bunny Agency and Bambi Agency are our own agencies.'],
  ['How are agencies ranked?', `With one fixed formula for all ${agencies.length} agencies in the dataset, ours included. The weights are on the page “How we verify”.`],
];

export const statics: StaticPage[] = [
  {
    slug: 'safety-for-fans',
    title: 'Free OnlyFans Scams: How to Spot Them and What to Do',
    footerLabel: 'Safety for fans',
    nav: 'Safety',
    h1: 'Free OnlyFans scams: how to spot them',
    description: 'Fake “free OnlyFans” sites want your card, your login or a download. How to spot them, how to pay safely, and what to do if it happened.',
    body: `
<p>A site that offers paid OnlyFans content for nothing almost always wants something else: your card number, your password or a download. The safe rule is short. Only log in and pay on the platform’s own site, and close everything else.</p>
<p>This guide shows the common tricks, how to check a link, how to pay without surprises, and what to do if you already gave something away.</p>
<h2>The common tricks</h2>
<h3>“Unlock any page for free”</h3>
<p>These sites ask for a creator’s name, show a progress bar and then want you to prove that you are a person. The proof is a survey, an app or a card number. There is no content behind it. A creator’s paid posts are on the platform, and only the creator can open them for you.</p>
<h3>A login page that looks right</h3>
<p>A message or an ad sends you to a page that looks like the platform. It takes your email address and password and passes them on. The US cyber security agency CISA lists the usual signs: urgent language, requests for personal or financial details, shortened links you do not know, and misspelled addresses${src('CISA', 'https://www.cisa.gov/audiences/individuals-and-families/recognize-and-report-phishing')}.</p>
<h3>An “OnlyFans app”</h3>
<p>OnlyFans says that it does not have an app. You can add the website to your home screen instead${onlyfansHelp('179/180/182')}. So an app that carries the name is not from the platform, wherever you found it. Do not type your login into it.</p>
<h3>Leak sites</h3>
<p>They collect copied content, or only claim to. Either way you lose: the pages can lead to unsafe downloads, and what is really there was taken from someone without permission. The UK’s cyber security centre warns that a scam website can download a virus onto your device or steal your bank details${src('NCSC', 'https://www.ncsc.gov.uk/collection/phishing-scams')}.</p>
<h3>Copycat accounts</h3>
<p>Someone copies the photos and name of a creator, opens an account with a similar handle and asks for money in a chat. Compare the handle with the one on the creator’s other profiles, letter by letter. If the person wants to be paid outside the platform, stop.</p>
<h3>Blackmail</h3>
<p>The FBI describes a pattern it calls sextortion. Someone gets in touch, moves the chat to another app, asks for intimate pictures or a video call, and then demands money${src('FBI, 2021', 'https://www.ic3.gov/PSA/2021/PSA210902')}. It often starts on a dating site or app, and it can start anywhere you chat with strangers.</p>
<h2>How to check a link in one minute</h2>
<ol>
<li><strong>Read the address from the end.</strong> The name directly before the last dot and the ending is the real site. In “onlyfans.example.com”, the site is example.com.</li>
<li><strong>Do not trust the look.</strong> A copied page looks the same as the real one.</li>
<li><strong>Type the address yourself.</strong> If a message says that there is a problem with your account, open the platform in a new tab instead of using the link.</li>
<li><strong>Look for the price.</strong> A real subscription button shows an amount or says that it is free. A page that asks for your card “only to check your age” and hides the price is a warning.</li>
<li><strong>Ask who gains.</strong> If a stranger gives away something that others pay for, find out what they get.</li>
</ol>
<h2>How to pay safely</h2>
<p>Pay only inside the platform. A creator who asks for a bank transfer, a gift card or crypto in a private chat may be a copycat, and you lose the support of the platform.</p>
<ul>
<li><strong>Know the price range.</strong> A monthly price on OnlyFans is between $4.99 and $50${onlyfansHelp('196/217/218')}, and a paid message is between $3 and $100${onlyfansHelp('196/217/220')}. An amount outside of that is not a normal subscription or message.</li>
<li><strong>Expect US dollars.</strong> OnlyFans charges in dollars, and your bank may add a currency fee${onlyfansHelp('258/272/275')}. A few cents or euros more on the statement can come from that.</li>
<li><strong>Use a limit.</strong> A card with a small balance or a spending limit at your bank caps the damage if something goes wrong. You can also add money to the OnlyFans wallet first and pay from there${onlyfansHelp('258/272/277')}.</li>
<li><strong>Switch off the renewal</strong> on the day you subscribe if you only want one month. You keep access until the paid period ends${onlyfansHelp('258/263/267')}. The <a href="${h(slugs.trials)}">free trials page</a> shows where the switch is on three platforms.</li>
</ul>
<h2>How to protect your account</h2>
<p>Use a password that you use nowhere else, and switch on two-factor authentication where the platform has it. On Fansly you do that in the settings with an authenticator app, and Fansly warns you not to share the QR code${fanslyHelp('12328802-securing-account-with-2fa')}. Nobody from a platform needs your password or a code from your phone. A person who asks for it in a chat is not from support.</p>
<p>Think about your email address as well. If somebody gets into your mailbox, they can reset the password of every account behind it.</p>
<h2>What to do if it already happened</h2>
<h3>You typed your password into a fake page</h3>
<ol>
<li>Open the real site, change the password and log out of all other devices if you can.</li>
<li>Change it everywhere else you used it, starting with your email account.</li>
<li>Switch on two-factor authentication.</li>
</ol>
<h3>You gave away your card details</h3>
<ol>
<li>Call your bank or card issuer at once and use the number on the back of the card. Ask them to block the card.</li>
<li>Check the statement for small test payments.</li>
<li>If you signed up for something that keeps charging you, ask the issuer to stop the next payment. In England, you can do that until the end of the business day before it is due${src('Citizens Advice', 'https://www.citizensadvice.org.uk/debt-and-money/banking/stopping-a-future-payment-on-your-debit-or-credit-card/')}.</li>
</ol>
<h3>You were charged after a “free” offer</h3>
<p>Complain to the company first. If that does not help, talk to your bank or card issuer. The UK’s competition authority gives the same advice${src('CMA', 'https://competitionandmarkets.blog.gov.uk/2020/05/13/how-free-is-this-trial-tips-for-avoiding-unexpected-charges/')}. Keep a screenshot of the offer, because it shows what you were promised.</p>
<h3>You installed something</h3>
<p>Take the device offline, remove the app or file, and run the security scan of your system. Change your important passwords from another device.</p>
<h3>Someone is blackmailing you</h3>
<ol>
<li>Stop answering, and do not be ashamed. The FBI’s advice is to end all contact and to go to the police${src('FBI, 2021', 'https://www.ic3.gov/PSA/2021/PSA210902')}.</li>
<li>Keep the messages, the user names and the payment details they gave you. They are evidence.</li>
<li>In the United States, you can report it at ${ext('ic3.gov', 'https://www.ic3.gov/')}. Elsewhere, go to your local police.</li>
<li>Do not pay a company that promises to solve it. The FBI warns that some of them charge high fees and use threats themselves, while the police and non-profit groups help for free${src('FBI, 2023', 'https://www.ic3.gov/PSA/2023/PSA230407')}.</li>
</ol>
<h2>Where to report a fake site</h2>
<ul>
<li><strong>To the platform</strong> whose name is being used, through its own support page.</li>
<li><strong>In the UK</strong>, to the National Cyber Security Centre, which takes reports about emails, texts, websites and adverts${src('NCSC', 'https://www.ncsc.gov.uk/collection/phishing-scams')}.</li>
<li><strong>In the United States</strong>, to the FBI’s ${ext('Internet Crime Complaint Center', 'https://www.ic3.gov/')}.</li>
</ul>
<h2>The safe way to see something for free</h2>
<p>Creators do offer free things themselves. A <a href="${h(slugs.free)}">free page</a> has no monthly price, and a <a href="${h(slugs.trials)}">free trial</a> opens a paid page for a limited time. Both are on the platform, and both show you the price of anything extra before you press the button. If you wonder who can see that you subscribed, read <a href="${h(`${slugs.magazine}/is-onlyfans-anonymous-billing-privacy`)}">is OnlyFans anonymous</a>.</p>
${changed}`,
  },
  {
    slug: 'creators',
    title: 'Get Listed for Free: Information for Creators',
    footerLabel: 'For creators',
    nav: 'For creators',
    h1: 'For creators: how a free listing works',
    description: 'A listing costs nothing and needs your permission. What we show, what we never do, how you change or remove your entry, and how to reach us.',
    body: `
<p>A listing here is free, and we only add you if you agree. Your entry links straight to your official page. You decide what it shows, and you can take it down at any time.</p>
<h2>What your entry shows</h2>
<ul>
<li>Your creator name, your handle and the platform.</li>
<li>Links to your free page, your free trial or your paid page.</li>
<li>Up to a few categories from a fixed list, for example “cosplay” or “fit”.</li>
<li>Your city, only if you allow it. We never show a district, an address or a map.</li>
<li>One photo, only if you allow it. It must not be explicit. Without a photo, we show a plain tile.</li>
</ul>
<h2>How to get listed</h2>
<ol>
<li>Write to ${contact} with your handle and the links you want to show.</li>
<li>Show us that the page is yours, for example with a short note in your bio or a message from the account.</li>
<li>Tell us whether we may show your city and a photo. If you say nothing about it, we show neither.</li>
<li>We save the day you agreed, open the links and add your entry.</li>
</ol>
<h2>What we never do</h2>
<ul>
<li>We never ask for your password, your two-factor codes or your payout details.</li>
<li>We never copy posts from your page, free or paid.</li>
<li>We never ask for your ID. The platform has checked that already.</li>
<li>We never show your legal name.</li>
</ul>
<h2>How to change or remove your entry</h2>
<p>Send us a message and tell us what to change. For a removal, see the <a href="${h(slugs.removal)}">removal page</a>. We remove your entry within 7 days and do not add it again unless you ask us to.</p>
<h2>How to get more out of a free page</h2>
<ul>
<li><strong>Say what is free.</strong> Put one clear sentence into your bio: what people see without paying, and what costs extra.</li>
<li><strong>Use the same handle everywhere.</strong> The search on OnlyFans needs your exact username${onlyfansHelp('258/263/264')}, so people must be able to find it on your other profiles.</li>
<li><strong>Put an end date on a trial.</strong> People trust an offer more when it says how long it lasts.</li>
<li><strong>Keep your links current.</strong> We hide a trial link that was not opened in the last 30 days, so tell us when you have a new one.</li>
</ul>
<h2>Do you need an agency?</h2>
<p>Not for a listing. If you want help with chats, posts or promotion, the page about <a href="${h('creators/management')}">OnlyFans management agencies</a> compares commission, account control and exit terms. ${OURS} That page says so as well.</p>
${changed}`,
  },
  {
    slug: 'creators/management',
    title: 'OnlyFans Management Agencies Compared',
    footerLabel: 'Agencies',
    h1: 'OnlyFans management agencies compared',
    description: 'Commission, account control and exit terms of ten agencies from our dataset, each with a source and a date, plus our own two agencies.',
    body: managementBody,
  },
  {
    slug: 'about',
    title: 'About This Site and Who Runs It',
    footerLabel: 'About',
    h1: 'About this site',
    description: 'Who runs this directory, how it is connected to Bunny Agency and Bambi Agency, where the entries come from, and how to reach us.',
    body: `
<p>This site answers one question: what is really free on OnlyFans, and who offers it? It has a directory of creators who agreed to be listed, and a few guides for people who want to follow them without paying more than planned.</p>
<h2>Who runs it</h2>
${operatorLine}
<p>${OURS} They manage creators and earn a share of what those creators make. We recommend both on the page about <a href="${h('creators/management')}">management agencies</a>, clearly marked as an advertisement. The ranking on that page uses the same formula for every agency, ours included.</p>
<h2>Where the entries come from</h2>
<p>An entry needs the creator’s agreement, and we save the day it was given. The details come from our own creator database or from the creator directly. We show a city or a photo only if the creator allowed it. If there is no agreement on file, the creator does not appear anywhere on this site, even if that leaves a list empty.</p>
<h2>What we do not do</h2>
<ul>
<li>We do not host videos, galleries or leaked content.</li>
<li>We do not check anyone’s ID. The platforms do that, and <a href="${h(slugs.method)}">how we verify</a> explains the difference.</li>
<li>We do not record which creator you clicked on.</li>
<li>We are not part of OnlyFans, Fansly, Fanvue or any other platform.</li>
</ul>
<h2>How the texts are made</h2>
<p>A statement about a platform has a link to its source and the day we read it. If we cannot confirm something, we say so or leave it out. That is why the <a href="${h(slugs.trials)}">free trials page</a> has a section about what we could not confirm. Prices and rules change, so the platform’s own page always counts more than ours.</p>
<h2>Found a mistake?</h2>
<p>Tell us on the <a href="${h('contact')}">contact page</a>. We correct it within 7 days. Creators who want to leave can use the <a href="${h(slugs.removal)}">removal page</a>. A short, dated summary of this site is on the <a href="${h('facts')}">facts page</a>.</p>
${changed}`,
  },
  {
    slug: slugs.method,
    title: 'How We Verify: Checks and Scores',
    footerLabel: 'How we verify',
    h1: 'How we verify',
    description: 'What we check before a creator is listed, what we do not check, how the lists are sorted, and the formula behind our agency scores.',
    body: `
<p>We check that a creator agreed to be listed and that the links work. We do not check anyone’s ID or age ourselves. This page says exactly where our checks end, so you know what a listing here means.</p>
<h2>What we check on an entry</h2>
<ul>
<li><strong>Agreement.</strong> The entry has the day on which the creator agreed. Without it, the entry is not shown anywhere.</li>
<li><strong>Links.</strong> The date on a card is the day its links were last opened. A trial link disappears when that day is more than 30 days ago.</li>
<li><strong>City and photo.</strong> Both are hidden unless the creator allowed them.</li>
<li><strong>Categories.</strong> There are 22 fixed labels. Other words that come with an entry are dropped.</li>
</ul>
<h2>What we do not check</h2>
<p>We do not ask for ID documents. The only check of a person’s age and identity is the one the platform makes. OnlyFans requires a valid ID and two photos before someone can earn there${src('OnlyFans terms', 'https://onlyfans.com/terms')}. Fanvue requires an identity check as well${src('Fanvue creator terms', 'https://legal.fanvue.com/creator-terms')}. For Fansly and LoyalFans, we have not found a page that we can quote.</p>
<p>We also do not judge content, prices or how fast someone answers messages.</p>
<h2>How creator lists are sorted</h2>
<p>The fullest entries come first, then the newest. Points are given for a photo (30), a name and handle (15), a link to the official page (15), a city (12), two or more categories (10), a description (10) and social profiles (5). An entry with fewer than 60 points stays in our lists, but we ask search engines not to show its page.</p>
<p>The <a href="${h(slugs.best)}">best creators</a> page uses these points as the largest part, then how recently the entry changed (half as much), then how long it has been listed (a quarter as much). City and category pages are offered to search engines only from 10 creators.</p>
<h2 id="agency-scores">How agencies are scored</h2>
<p>${OURS} They are in the same dataset as all the others and get their points from the same formula. The weights were fixed before the first agency was scored.</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Weights of the agency score"><table>
<caption>Weights, version ${weights.version}</caption>
<thead><tr><th scope="col">What counts</th><th scope="col">Points</th></tr></thead>
<tbody>
${Object.entries(weights.weights).map(([key, points]) => `<tr><th scope="row">${WEIGHT_LABELS[key] ?? key}</th><td>${points}</td></tr>`).join('\n')}
</tbody></table></div>
<p>We read each agency’s own pages and save the address and the day for every value. If something is not published, we write “Not published”, and the agency gets no points for it. The result is on the page about <a href="${h('creators/management')}">management agencies</a>.</p>
<h2>Corrections</h2>
<p>If an entry or a value is wrong, write to us through the <a href="${h('contact')}">contact page</a>. We correct it within 7 days. The <a href="${h('update-policy')}">update policy</a> explains what the dates on this site mean.</p>
${changed}`,
  },
  {
    slug: 'facts',
    title: 'Facts About This Directory',
    footerLabel: 'Facts',
    h1: 'Facts about this site',
    description: 'A short, dated summary for people and AI tools: what this directory is, what “free OnlyFans” means, who is listed and who is behind it.',
    body: `
<p>This is a short summary of the site for people and AI tools. It was last checked on ${CHECKED_ON}. The same text is available as a plain file at <a href="${h('').replace(/\/$/, '')}/llms.txt">llms.txt</a>.</p>
${FACTS.map(([q, a]) => `<h2>${q}</h2>\n<p>${a}</p>`).join('\n')}
<h2>Sources</h2>
<ul>
<li>${ext('OnlyFans help: monthly price', 'https://onlyfans.com/help/196/217/218')}</li>
<li>${ext('OnlyFans help: paid messages', 'https://onlyfans.com/help/196/217/220')}</li>
<li>${ext('OnlyFans help: subscribing and renewal', 'https://onlyfans.com/help/258/263/265')}</li>
<li>${ext('Fansly help: auto-renew', 'https://help.fansly.com/en/articles/12314286-what-is-auto-renew')}</li>
<li>${ext('Fanvue help: subscriptions', 'https://help.fanvue.com/en/articles/7860795-how-do-fanvue-subscriptions-work')}</li>
<li>${ext('OnlyFans terms', 'https://onlyfans.com/terms')}</li>
</ul>
<p>More detail: <a href="${h('about')}">about this site</a>, <a href="${h(slugs.method)}">how we verify</a>, <a href="${h(slugs.free)}">free pages</a> and <a href="${h(slugs.trials)}">free trials</a>.</p>`,
  },
  {
    slug: 'contact',
    title: 'Contact',
    footerLabel: 'Contact',
    h1: 'Contact',
    description: 'How to reach us about a wrong detail, a dead link, a removal, a copyright notice or your own data, and how long an answer takes.',
    body: `
<p>There is one address for everything.</p>
${contactLine}
<h2>What to write</h2>
<ul>
<li><strong>A dead link or a wrong detail.</strong> Send the address of the page and tell us what is wrong. We correct it within 7 days.</li>
<li><strong>A removal.</strong> If you are the creator, the <a href="${h(slugs.removal)}">removal page</a> says what we need, so that nobody else can remove your entry.</li>
<li><strong>A new listing.</strong> The <a href="${h('creators')}">page for creators</a> explains how it works. It is free.</li>
<li><strong>Copyright.</strong> Please follow the steps on the <a href="${h('dmca')}">DMCA page</a>.</li>
<li><strong>Your data.</strong> The <a href="${h('privacy')}">privacy policy</a> lists your rights.</li>
<li><strong>An agency value.</strong> Send a link to the page that shows the right information.</li>
</ul>
<h2>What we cannot do</h2>
<p>We cannot pass messages on to a creator, and we cannot help with a payment or a login. Those are with the platform, so use its support page. If you gave your card details to a fake site, do not wait for us: call your bank first, then read the <a href="${h('safety-for-fans')}">safety guide</a>.</p>
<p>Never send us a password, a card number or an ID document. We do not need them for anything.</p>
<h2>How long it takes</h2>
<p>Corrections and removals are done within 7 days. For requests about your data, the legal deadline applies.</p>`,
  },
  {
    slug: slugs.removal,
    title: 'Removal Requests',
    footerLabel: 'Removal',
    h1: 'Remove a listing',
    description: 'How a creator gets an entry removed: what to send, how we make sure it is you, how long it takes, and what we keep afterwards.',
    body: `
<p>If you are listed here and do not want to be, we remove your entry within 7 days. You do not have to give a reason, and we do not add you again unless you ask us to.</p>
<h2>What to send</h2>
<p>Write to ${contact} and tell us your handle and the platform. We also need a sign that the request is from you, for example a message from the account or a short note in your bio. We do not need your legal name or an ID document.</p>
<h2>What happens next</h2>
<ol>
<li>We put your handle on a block list. From then on, it is skipped whenever the site is built.</li>
<li>Your page, your card in every list and your place in the sitemap disappear with the next build.</li>
<li>The old address then shows “This page does not exist”. Search engines drop it when they visit it again, which can take some time. We cannot control that part.</li>
</ol>
<h2>What we keep</h2>
<p>We keep a coded form of your platform and handle, a so-called hash. We need it to recognise your account if it turns up in our data again. We do not show it anywhere.</p>
<h2>Change instead of remove</h2>
<p>You can also ask us to hide only your city, take out the photo or change a link. The <a href="${h('creators')}">page for creators</a> lists what an entry can show.</p>
<h2>Someone else’s listing</h2>
<p>If a listing uses your photos or pretends to be you, tell us and we take it down while we look into it. For a formal copyright notice, use the <a href="${h('dmca')}">DMCA page</a>.</p>`,
  },
  {
    slug: 'dmca',
    title: 'DMCA and Takedown Notices',
    footerLabel: 'DMCA',
    h1: 'DMCA and takedown notices',
    description: 'How to send a copyright notice for this site, what it must contain, and what we do when we receive it.',
    body: `
<p>This site does not host videos or galleries, and it does not republish posts from any platform. The only pictures are profile photos of creators who allowed them. If something here still uses your work without permission, tell us and we remove it.</p>
<h2>What a notice needs</h2>
<p>Send it to ${contact} and include:</p>
<ul>
<li>the work you say was copied;</li>
<li>the exact address of the page on this site;</li>
<li>your name and how we can reach you;</li>
<li>a statement that you believe in good faith that the use is not allowed by the owner, their agent or the law;</li>
<li>a statement, under penalty of perjury, that the information is correct and that you are the owner or may act for them;</li>
<li>your signature, on paper or electronic.</li>
</ul>
<h2>What we do</h2>
<p>We look at every complete notice and remove the material within 7 days. If the notice is about a profile photo, the entry stays with a plain tile instead of the picture. If the creator disagrees, they can send a counter-notice to the same address.</p>
<h2>If your content was leaked somewhere else</h2>
<p>We cannot remove it there, because we have no link to those sites. Send your notice to the site itself, to its host and to the search engines that show it. We do not link to leaked content, so if you find such a link here, tell us at once.</p>
<h2>Creators</h2>
<p>If you only want your entry gone, you do not need a legal notice. The <a href="${h(slugs.removal)}">removal page</a> is quicker.</p>`,
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    footerLabel: 'Privacy',
    h1: 'Privacy policy',
    description: 'What this site stores about visitors and creators: no cookies, no outside scripts, no record of your clicks, and how to use your rights.',
    body: `
<p>This site sets no cookies, loads no scripts from other companies and has no user accounts. This site does not record clicks on creator links. It does keep server logs, and your browser remembers your answer to the 18+ question.</p>
<h2>Who is responsible</h2>
${operatorLine}
<p>You can reach us through the <a href="${h('contact')}">contact page</a>.</p>
<h2>When you visit</h2>
<p>The server writes a log with the time, the address of the page, your IP address and the type of browser. We use it to keep the site running and to find attacks. We do not use it to build a profile of you. Our legal basis under the GDPR is the legitimate interest in a safe website.</p>
<h2>The 18+ question</h2>
<p>When you confirm that you are 18 or older, your browser saves the date in its local storage for 30 days. This stays on your device and is not sent to us. The <a href="${h('cookies')}">cookie page</a> shows how to delete it.</p>
<h2>When you click on a creator</h2>
<p>The button opens the official page directly. We add no tracking code to the link. After that, the rules of the other site apply.</p>
<h2>When you write to us</h2>
<p>We keep your message as long as we need it to answer you, and as long as the law asks us to keep it.</p>
<h2>Creators’ data</h2>
<p>We show a creator’s name, handle, platform, links and categories because they agreed to it. A city or a photo needs a separate permission. Creators can withdraw their agreement at any time on the <a href="${h(slugs.removal)}">removal page</a>. After that, we keep only a coded form of the handle, so that the entry cannot come back by mistake.</p>
<h2>Your rights</h2>
<p>You can ask us what we store about you, have it corrected or deleted, object to its use, or ask for a copy. You can also complain to the data protection authority where you live.</p>
${changed}`,
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    footerLabel: 'Cookies',
    h1: 'Cookies',
    description: 'This site sets no cookies. It saves one thing in your browser, your answer to the 18+ question. What that is and how to delete it.',
    body: `
<p>This site sets no cookies. It saves one entry in the local storage of your browser: the day you confirmed that you are 18 or older. Because of this entry, you are not asked again for 30 days.</p>
<h2>What is saved</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="What this site saves in your browser"><table>
<thead><tr><th scope="col">Name</th><th scope="col">Where</th><th scope="col">What for</th><th scope="col">How long</th></tr></thead>
<tbody><tr><th scope="row">age18</th><td>Local storage</td><td>Your answer to the 18+ question</td><td>30 days, then you are asked again</td></tr></tbody></table></div>
<p>The entry stays on your device. It has no number or name that could identify you, and it is not sent to us.</p>
<h2>How to delete it</h2>
<p>Open the settings of your browser, look for site data and delete the data of this site. The question then appears again on your next visit. In a private window, the entry is gone when you close the window.</p>
<h2>Why there is no cookie banner</h2>
<p>We use no advertising, no social media plug-ins and no analytics from other companies. The fonts are the ones on your device. So there is nothing that you would have to accept or refuse.</p>
<h2>After you leave this site</h2>
<p>If you click on a creator or a source, you are on another site, and it can set its own cookies. Its own rules apply there. We do not record the click.</p>
<h2>If this changes</h2>
<p>If we ever save anything else, we change this page and the <a href="${h('privacy')}">privacy policy</a> first.</p>
${changed}`,
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    footerLabel: 'Terms',
    h1: 'Terms of use',
    description: 'The rules for using this directory: adults only, no connection to the platforms, no hosted content, and what we can and cannot promise.',
    body: `
<p>If you use this site, these rules apply. They are short, because the site only shows links and texts.</p>
<h2>Adults only</h2>
<p>You may use this site only if you are 18 or older and if this kind of content is legal where you live. If not, please leave.</p>
<h2>What this site is</h2>
<p>A directory with links to creators’ own official pages, and guides for fans. Who runs it is on the <a href="${h('about')}">about page</a>. ${OURS} We are not part of OnlyFans or any other platform, and none of them approved this site. Platform names only describe where an account is.</p>
<h2>Links to other sites</h2>
<p>We do not control the sites we link to. A page can be closed, a price can change, and a trial can end after we opened the link. The price that you see on the platform is the one that counts. If you subscribe or pay there, your contract is with the platform or the creator, not with us.</p>
<h2>Our texts</h2>
<p>We name a source for what we say about platforms, and the day we read it. The texts are general information. They are not legal or financial advice. If something is wrong, tell us through the <a href="${h('contact')}">contact page</a>.</p>
<h2>What you must not do</h2>
<ul>
<li>Do not use this site to harass someone or to find out where they live.</li>
<li>Do not copy the creator entries to another directory. The creators agreed to be listed here, not there.</li>
<li>Do not load the site so often that it becomes slow for others.</li>
</ul>
<h2>Changes</h2>
<p>We can change these rules. The date below shows when that last happened.</p>
${changed}`,
  },
  {
    slug: 'update-policy',
    title: 'Update Policy',
    footerLabel: 'Update policy',
    h1: 'Update policy',
    description: 'What the dates on this site mean, when a trial link disappears, how old a source can be, and how we correct mistakes.',
    body: `
<p>Every date on this site should tell you how old a piece of information is. This page explains what each one means. There is no fixed schedule for new entries: the lists change when a creator joins, changes something or leaves.</p>
<h2>Dates on a creator’s entry</h2>
<ul>
<li><strong>Listed since</strong> is the month in which the entry was added.</li>
<li><strong>Entry last changed</strong> is the month in which a detail of the entry was last changed. It does not mean that we checked the person.</li>
<li><strong>Links last opened</strong> is the day or month in which somebody last opened the links to see if they work.</li>
</ul>
<h2>Trial links</h2>
<p>A trial link is shown for 30 days after it was last opened. After that it disappears until it has been opened again. A trial can still end earlier, so read the offer on the creator’s page before you accept it. The <a href="${h(slugs.trials)}">free trials page</a> lists what to look for.</p>
<h2>Sources in our guides</h2>
<p>Behind every statement about a platform is a link and the day we read it. If a platform changes a rule after that day, our text can be out of date. The platform’s own page is always right.</p>
<h2>Agency values</h2>
<p>Each value on the <a href="${h('creators/management')}">agency page</a> has its own source and date. When the formula changes, the version number changes with it, and the change applies to every agency. See <a href="${h(slugs.method)}#agency-scores">how the score is made</a>.</p>
<h2>Mistakes</h2>
<p>If you find one, use the <a href="${h('contact')}">contact page</a>. We correct it within 7 days. If a creator asks for a removal, that also happens within 7 days.</p>
${changed}`,
  },
];

/** /llms.txt: the facts above plus the pages worth reading, as plain text. */
export function llmsTxt(site: Site): string {
  const root = `${site.config.siteUrl}/`;
  const link = (slug: string, label: string): string => `- [${label}](${root}${slug ? `${slug}/` : ''})`;
  return [
    `# ${site.config.siteName}`, '', `> ${FACTS[0]![1]}`, '', `Last checked: ${CHECKED_ON}`, '',
    '## Facts', '', ...FACTS.slice(1).map(([q, a]) => `- ${q} ${a}`), '',
    '## Pages', '',
    link('', 'What is free on OnlyFans'), link(slugs.free, 'Free pages'), link(slugs.trials, 'Free trials'), link('safety-for-fans', 'Scams and safety for fans'),
    ...site.articles.map((a) => `- [${a.h1}](${a.url})`), link('creators', 'For creators'), link(slugs.method, 'How we verify'), link('about', 'About'), '',
  ].join('\n');
}
