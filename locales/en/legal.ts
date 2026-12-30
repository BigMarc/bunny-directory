// Trust and legal pages, the safety guide and the pages for creators. Authored HTML, ≥150 words each (gate 10), linked from every footer.
// A public build without operator and contact details or a relationship disclosure stops
// in organization.ts, so the "preview" sentences below can only appear on this computer.
import { directory } from 'creator-directory-data/software/index.js';
import type { Site, StaticPage } from '@directory/core/site/types.ts';
import { agencies, managementBody, weights } from './management.ts';
import { G } from './guide-kit.ts';
import { slugs } from './slugs.ts';
import { CHECKED_ON, editorialNote, ext, fanslyHelp, h, onlyfansTerms, src, termsSource } from './sources.ts';

const email = process.env.CONTACT_EMAIL?.trim();
const orgName = process.env.ORG_NAME?.trim();
const orgAddress = process.env.ORG_ADDRESS?.trim();

const contactLine = email ? `<p>Email: <a href="mailto:${email}">${email}</a></p>` : '<p>Contact is unavailable in this preview. No request can be sent here. For a payment or account issue, use the platform’s own support.</p>';
const operatorLine = orgName ? `<p>${orgName}${orgAddress ? `, ${orgAddress}` : ''}</p>` : '<p>This is a preview. The name and address of the operator are printed here before the site opens.</p>';
const interest = 'We run Bunny Agency and Bambi Agency and can earn commission when a creator signs with either.';
const scamAdvice = src('FTC recovery steps', 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed');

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
const FACTS: [string, string, (readonly [string, string])?][] = [
  ['What is this site?', 'A directory of creators with links to their own official pages, and guides that explain what is free on OnlyFans and what is not. It is for adults aged 18 and over.'],
  ['What does “free OnlyFans” mean?', 'Either a free page, which has no monthly price, or a free trial, which opens a paid page for a limited time. Locked posts and paid messages can cost money on both.'],
  ['What does a paid subscription include?', 'Check the period and total on the offer. OnlyFans treats pay-per-view purchases separately from the subscription.', termsSource],
  ['How can I tell when a trial ends?', 'Check the end date, renewal price and cancellation deadline in your account. The date on a directory card only records a link check. We cannot confirm your personal offer.'],
  ['Who is listed?', 'Only creators who agreed. A city or a photo is shown only with permission, and a trial link only with a recorded check within 30 days of the build.'],
  ['Does this site check the ID of creators?', 'No. We require a recorded source for adult verification. OnlyFans requires a valid ID and two photos from creators.', termsSource],
  ['Does this site host content?', 'No videos, no galleries and no leaked content. At most one photo per creator, never an explicit one.'],
  ['Who is behind it?', `${orgName || 'The operator has not been named in this preview.'} ${interest}`],
  ['How are agencies ranked?', `With one fixed formula for all ${agencies.length} agencies in the dataset, ours included. The weights are on the page “How we verify”.`],
];

// PLAN Q10 holds the publisher’s Bink entry until its relationship is confirmed.
const software = directory('en', ['bink-bio'], {
  heading: "Can a visitor tell which offer stays free?",
  example: "A free subscription and a trial can sit side by side in a creator’s bio. Give each a separate button. On the trial button, state what happens when the offer ends. Open the public page while signed out and follow both paths. If the landing page shows a different offer, correct the label or remove the shortcut before sharing it.",
  sample: [
    "Button wording for a page with optional paid posts",
    "Use “Follow free · paid posts optional” if that matches the page. Suppose a promotion can be claimed until 8 May. Set yourself a reminder to remove only the trial button on that date. A visitor who joined earlier should still check their own renewal date in their account. Test that the free link still works.",
  ],
  tools: {
    "getallmylinks": "Start with the free plan. Can you edit each button separately? Check that a feature you need will still work after the trial. Check whether you’ve selected monthly or annual billing before upgrading.",
    "link-me": "Compare the free plan with the monthly plan you’re trying. Before the trial ends, check which buttons will remain editable if you stay on the free plan.",
    "bruqi": "For a copied preview image, compare the time needed to file your own report with the likely cost of a paid service. Keep the original post address handy.",
  },
  next: [h(slugs.trials), "See how fans check a trial offer"],
});

export const statics: StaticPage[] = [
  {
    slug: 'software',
    footerLabel: 'Creator software',
    title: 'Software for creators with free pages',
    h1: 'Software for creators with free pages',
    description: 'Compare bio links, post scheduling and content protection for a free creator page. Check which plans stay free after a trial ends.',
    body: `<p>For a short promotion, test whether you can remove the trial button and keep the free page working. A free software plan and a trial of paid features can appear on the same price list.</p>
<p><a href="#tools">Jump to the tool comparison</a></p>
<details><summary>How much could the link tool cost after a trial?</summary>
<p>GetAllMyLinks lists a free plan, a 14-day trial and a $9 monthly Creator plan${src('GetAllMyLinks pricing', 'https://try.getallmylinks.com/')}. Link.me lists a free plan, a seven-day trial on monthly plans and Plus at $9.99 a month${src('Link.me pricing', 'https://link.me/')}.</p>
<p>For two full paid months at those prices, double each fee. That gives $18 for Creator and $19.98 for Plus, a difference of $1.98 before tax if the currencies match. The features may differ. Check the currency, billing period and first payment date at checkout. Neither trial sets the end date of a fan’s offer.</p>
</details>
${editorialNote}` + software
      .replace('<div class="sd-controls"', `<p id="tools">Search by tool name. Leave the platform filter clear to include tools with unconfirmed support. Your search and filters appear in the address, so leave out personal details.</p>
<noscript><p>Filters need JavaScript. All tools are shown. Use Find on page to search by name.</p></noscript>
<div class="sd-controls"`)
      .replace('type="search"', 'type="search" aria-describedby="tools"')
      .replaceAll('rel="nofollow"', 'rel="nofollow noopener"'),
  },
  {
    slug: 'safety-for-fans',
    title: 'Free OnlyFans Scams: How to Spot Them and What to Do',
    footerLabel: 'Safety for fans',
    nav: 'Safety',
    h1: 'Free OnlyFans scams: how to spot them',
    description: 'Fake “free OnlyFans” sites want your card, your login or a download. How to spot them, how to pay safely, and what to do if it happened.',
    body: `
<p>If a “free” offer asks for your password, card details or a download on another site, stop. Open the platform yourself and look for the creator’s handle there.</p>
<p><a href="#check-link">Check an address</a> · <a href="#unexpected-charge">Check a charge</a> · <a href="${h('contact')}">Report a directory link</a></p>
<h2 id="check-link">Is this the official page?</h2>
<p>On a phone, tap the address bar to see the full address. For OnlyFans, look for <strong>onlyfans.com</strong>. In <strong>onlyfans.com.example.org</strong> the platform name is just part of another site’s address.</p>
<p>If a message asks you to sign in, close it. Open the site from a bookmark you trust or type the address yourself${src('FTC phishing advice', 'https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams')}. Then compare the creator’s exact handle. Even on the right site, you could be looking at a different account. If several names look alike, <a href="${h(`${slugs.magazine}/onlyfans-search-not-working`)}">check the profile address and handle</a>.</p>
<p>Got an email about a renewal, a payment or a new account? <a href="${h(`${slugs.magazine}/onlyfans-email-real-or-scam`)}">Check whether the email is real</a> without using its link.</p>
<p>If a listing here sends you somewhere unexpected, <a href="${h('contact')}">report the page on this directory</a>. Send only the public page address and what looked wrong. Leave out personal details, private messages and trial codes.</p>
<h2>Before you pay</h2>
<p>Check the amount due now, currency, any repeat payment and the cancellation deadline. Skip a <a href="${G.ppv}">paid post or message (PPV)</a> if you only wanted a free subscription. Use the <a href="${h(slugs.trials)}#check-offer">offer checklist</a> if a trial or discount appears.</p>
<p>Pay only through the platform’s own checkout. If someone asks for a gift card code, a payment app or crypto instead, read <a href="${G.offPlatform}">what you risk by paying a creator outside the platform</a>.</p>
<h2 id="unexpected-charge">You were charged after a “free” offer</h2>
<p>If you didn’t authorise the payment or gave card details to a fake site, contact the card issuer immediately using a trusted number, such as the one on the card. Explain what happened and ask about reversing the charge${scamAdvice}.</p>
<p>If you recognise the account, compare the amount and date with your payment history. Look for an individual purchase or renewal. If the statement shows a name you don’t know, see <a href="${G.shift}">what a charge from Shift Holdings Ltd is</a>. To stop future renewals, <a href="${h(slugs.trials)}#renewal">check the subscription status</a> and save your cancellation confirmation. Ask the platform about a charge you can’t explain. We can’t reverse it or promise a refund. If the charge was wrong or for something you never received, read <a href="${h(`${slugs.magazine}/onlyfans-refund-chargeback-for-fans`)}">when your card issuer can dispute it</a>.</p>
<p>On Fansly or Fanvue, see <a href="${G.cancel}">how to cancel a subscription or trial</a> and <a href="${G.refunds}">which payments the platform reviews for a refund</a>.</p>
<h2>You entered a password or installed something</h2>
<p>From a trusted device, change a compromised password on the real site and anywhere else you reused it. If you downloaded something suspicious, update your security software and run a scan${scamAdvice}. If someone else may be in your account, follow <a href="${G.hacked}">the first steps for a hacked fan account</a>, starting with your email. If it came from a leak site or an unlock app, read <a href="${h(`${slugs.magazine}/onlyfans-leaks-legal-safe`)}">what the law says about leak sites and why they are risky</a>.</p>
<h2>Someone is threatening to share private photos</h2>
<p>Stop responding and contact local law enforcement. In the US you can report threats to the FBI through ${ext('IC3', 'https://www.ic3.gov/')}${src('FBI guidance on sextortion', 'https://www.ic3.gov/PSA/2021/PSA210902')}. <a href="${G.blackmail}">What to do about online blackmail</a> has the first steps and the services that help adults in the UK and the US. Don’t send private material to this directory.</p>
<h2 id="more">More on scams and safety</h2>
<ul>
<li><a href="${G.offPlatform}">Creators who want payment off the platform</a>: what you could get back, by payment method.</li>
<li><a href="${G.blackmail}">Online blackmail</a>: what to do when someone threatens to share private images or to tell people about your account.</li>
<li><a href="${G.hacked}">Fan account hacked</a>: email first, then devices, password and two-factor sign-in.</li>
<li><a href="${G.email}">Is this OnlyFans email real?</a>: how to check a renewal or payment notice without using its link.</li>
<li><a href="${G.leaks}">Leak sites and unlock apps</a>: what copyright law says, and why they put your device at risk.</li>
<li><a href="${G.search}">Search or link not working</a>: how to find the real page and tell a copy from it.</li>
</ul>
<h2>The safe way to see something for free</h2>
<p>Creators do offer free things themselves. A <a href="${h(slugs.free)}">free page</a> has no monthly price, and a <a href="${h(slugs.trials)}">free trial</a> opens a paid page for a limited time. Look for the price of each optional extra before you agree. If you wonder who can see that you subscribed, read <a href="${h(`${slugs.magazine}/is-onlyfans-anonymous-billing-privacy`)}">is OnlyFans anonymous</a>.</p>
${editorialNote}`,
  },
  {
    slug: 'creators',
    title: 'Listing Permissions and Corrections',
    footerLabel: 'For creators',
    nav: 'For creators',
    h1: 'For creators: how a free listing works',
    description: 'A listing costs nothing and needs your permission. What we show, what we never do, how you change or remove your entry, and how to reach us.',
    body: `
<p>A listing here is free, and we only add you if you agree. You can request its removal at any time, even if you still want your account listed elsewhere.</p>
<h2>What your entry shows</h2>
<ul>
<li>Your creator name, your handle and the platform.</li>
<li>Links to your free page, your free trial or your paid page.</li>
<li>Up to a few categories from a fixed list, for example “cosplay” or “fit”.</li>
<li>Your city, only if you allow it. We never show a district, an address or a map.</li>
<li>One photo, only if you allow it. It must not be explicit. Without a photo, we show a plain tile.</li>
</ul>
<h2>Where listing details come from</h2>
<p>CheckMyGirls handles creator submissions. A listing there alone does not give us permission to show a profile here. Our entry needs a dated consent record covering this directory. City and photo permissions are separate. We have no application form on this site.</p>
<h2>What we never do</h2>
<ul>
<li>We never ask for your password, your two-factor codes or your payout details.</li>
<li>We never copy posts from your page, free or paid.</li>
<li>We never ask you to send us an ID document.</li>
<li>We use the public creator name on the entry. Keep private details out of it.</li>
</ul>
<h2>How to change or remove your entry</h2>
<p>Use the <a href="${h('contact')}">contact page</a> to request a change. For a removal, see the <a href="${h(slugs.removal)}">removal page</a>. We remove your entry within seven days of confirming your request and block it from returning.</p>
<h2>How to get more out of a free page</h2>
<ul>
<li><strong>Say what is free.</strong> Put one clear sentence into your bio: what people see without paying, and what costs extra.</li>
<li><strong>Check the destination.</strong> Match the handle in each public link with the account you want fans to reach.</li>
<li><strong>Put an end date on a trial.</strong> Distinguish the claim deadline from the length of access.</li>
<li><strong>Keep your links current.</strong> We hide trial links without a recorded check within 30 days of the build, so tell us when you have a new one.</li>
</ul>
<p>Before sharing a promotion, <a href="${h('software')}">test the two buttons on your bio page</a> and check what the link service itself costs.</p>
<h2>Do you need an agency?</h2>
<p>Not for a listing. If you want help with chats, posts or promotion, the page about <a href="${h('creators/management')}">OnlyFans management agencies</a> compares commission, account control and exit terms. ${interest}</p>
${editorialNote}`,
  },
  {
    slug: 'creators/management',
    title: 'OnlyFans Management Agencies Compared',
    footerLabel: 'Agencies',
    h1: 'OnlyFans management agencies compared',
    description: 'Compare the ten highest scores, reported commission, login control and exit terms. Our recommendations appear separately from the results.',
    body: managementBody,
  },
  {
    slug: 'about',
    title: 'About This Site and Who Runs It',
    footerLabel: 'About',
    h1: 'About this site',
    description: 'Who runs this directory, how it is connected to Bunny Agency and Bambi Agency, where the entries come from, and how to reach us.',
    body: `
<p>The Free OnlyFans Creators editorial team writes these guides and explains how we list accounts with permission. We compare free pages, trials and paid access, but only the offer in your account can confirm what you’ll pay.</p>
<h2>Who runs it</h2>
${operatorLine}
<p>${interest} We recommend them on the <a href="${h('creators/management')}">management page</a>. Their placement is our choice. Their scores follow the same published formula as every other entry.</p>
<h2>Where the entries come from</h2>
<p>An entry needs the creator’s agreement, and we save the day it was given. We use a supplied creator roster. CheckMyGirls handles submissions, and we need separate permission for this directory. We show a city or a photo only if the creator allowed it. If there is no agreement on file, the creator does not appear anywhere on this site, even if that leaves a list empty.</p>
<h2>What we do not do</h2>
<ul>
<li>We do not host videos, galleries or leaked content.</li>
<li>We do not check anyone’s ID. See <a href="${h(slugs.method)}">how we verify</a> for the evidence we require.</li>
<li>We add no click tracking to outgoing links. See <a href="${h('privacy')}">privacy</a> for records of visits.</li>
<li>We are not part of OnlyFans, Fansly, Fanvue or any other platform.</li>
</ul>
<h2 id="editorial-team">Editorial responsibility</h2>
<p>A statement about a platform has a link to its source and the day we read it. If we cannot confirm something, we say so or leave it out. That is why the <a href="${h(slugs.trials)}">free trials page</a> explains what a link cannot tell us. Prices and rules change, so the platform’s own page always counts more than ours.</p>
<h2>Found a mistake?</h2>
<p>Tell us on the <a href="${h('contact')}">contact page</a>. We respond to correction requests within seven days. Creators who want to leave can use the <a href="${h(slugs.removal)}">removal page</a>. Read a dated summary on the <a href="${h('facts')}">facts page</a>.</p>
${editorialNote}`,
  },
  {
    slug: slugs.method,
    title: 'How We Verify: Checks and Scores',
    footerLabel: 'How we verify',
    h1: 'How we verify',
    description: 'What we check before a creator is listed, what we do not check, how the lists are sorted, and the formula behind our agency scores.',
    body: `
<p>We require a dated permission record, a recorded source for adult verification and a direct platform link. We don’t examine anyone’s ID or guarantee that a listed offer still works.</p>
<h2>What we check on an entry</h2>
<ul>
<li><strong>Agreement.</strong> The entry has the day on which the creator agreed. Without it, the entry is not shown anywhere.</li>
<li><strong>Links.</strong> We check the platform address and handle in the record. A trial needs a recorded link check within 30 days of the build. A free or paid link can have an unknown check date. See the <a href="${h(slugs.trials)}#check-offer">trial checklist</a> before accepting an offer.</li>
<li><strong>City and photo.</strong> Both are hidden unless the creator allowed them.</li>
<li><strong>Language.</strong> English must be recorded explicitly. We never infer it from a city or country.</li>
<li><strong>Categories.</strong> There are 22 fixed labels. Other words that come with an entry are dropped.</li>
</ul>
<h2>What we do not check</h2>
<p>We don’t examine ID documents. OnlyFans requires a valid ID and two photos from creators${onlyfansTerms}. Fansly’s creator application asks for government photo ID, a photo and a video with the ID and a sign${fanslyHelp('12315598-how-to-apply-to-be-a-creator-on-fansly')}. Those procedures don’t establish who controls a particular account today.</p>
<p>We also do not judge content, prices or how fast someone answers messages.</p>
<h2>How creator lists are sorted</h2>
<p>The fullest entries come first, then the newest. Points are given for a photo (30), a name and handle (15), a link to the official page (15), a city (12), two or more categories (10), a description of at least 40 characters (10) and social profiles (5). For search eligibility an entry needs at least 60 points and three kinds of detail from location, languages, categories, page links and social links. We omit activity from the public record.</p>
<p>On the <a href="${h(slugs.best)}">best documented entries</a> page, multiply completeness by 0.4. Add up to 20 points for the entry date, falling evenly to zero over 365 days. Add up to 10 for time since the first recorded date, rising evenly over 730 days. The activity component always contributes zero here.</p>
<p>A city, category or combined page needs ten search-eligible entries for indexing. Related entries can share a city, category, language or country. A match doesn’t guarantee the same prices or offers.</p>
<h2 id="agency-scores">How agencies are scored</h2>
<p>${interest} We use the same formula for their scores as for the other agencies. A recommendation adds no points. Bunny Agency runs the dataset and has a financial interest in both agencies and in Die OnlyFans Agentur.</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Weights of the agency score"><table>
<caption>Weights, version ${weights.version}</caption>
<thead><tr><th scope="col">What counts</th><th scope="col">Points</th></tr></thead>
<tbody>
${Object.entries(weights.weights).map(([key, points]) => `<tr><th scope="row">${WEIGHT_LABELS[key] ?? key}</th><td>${points}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Each criterion gets 0 to 10 points. Multiply each score by the weight shown, divide by 10, add the results and round the total to one decimal. For example, 4 out of 10 for account control contributes 4 × 15 ÷ 10 = 6 points out of 100. Equal totals share a rank. The next rank counts every agency ahead.</p>
<p>For the commission comparison we use the maximum published rate, or the minimum if that is all we have. Gross and unspecified bases are divided by 0.8 to estimate a net equivalent, assuming a 20% platform fee. Lower rates score higher. A minimum alone earns half the usual points. The table shows what the agency said.</p>
<p>We save the source address and the day for each published value. An unknown term earns no credit for disclosure. A confirmed zero fee counts as a published term. The result is on the page about <a href="${h('creators/management')}">management agencies</a>.</p>
<h2>Corrections</h2>
<p>If an entry or a value is wrong, write to us through the <a href="${h('contact')}">contact page</a>. We respond to correction requests within seven days. The <a href="${h('update-policy')}">update policy</a> explains what the dates on this site mean.</p>
<h2>Related pages about this site</h2>
<p>The <a href="${h('facts')}">facts page</a> has a dated summary of the dataset. Creators can read <a href="${h('creators')}">how a listing works and what they can change</a>, or <a href="${h(slugs.removal)}">ask for removal</a>. The <a href="${h('privacy')}">privacy policy</a> says what this site records about visitors.</p>
${editorialNote}`,
  },
  {
    slug: 'facts',
    title: 'Facts About This Directory',
    footerLabel: 'Facts',
    h1: 'Facts about this site',
    description: 'A short, dated summary for people and AI tools: what this directory is, what “free OnlyFans” means, who is listed and who is behind it.',
    body: `
<p>Free pages have no subscription fee, but individual purchases can cost extra. A trial ends and may lead to a paid period.</p>
<p>Checked on ${CHECKED_ON}. Read the same facts in <a href="${h('').replace(/\/$/, '')}/llms.txt">llms.txt</a>.</p>
${FACTS.map(([q, a, source]) => `<h2>${q}</h2>\n<p>${a}${source ? src(...source) : ''}</p>`).join('\n')}
<p>Read <a href="${h(slugs.method)}">how we verify</a>, compare <a href="${h(slugs.free)}">free pages</a> and <a href="${h(slugs.trials)}">free trials</a> or <a href="${h('contact')}">flag a mistake</a>.</p>`,
  },
  {
    slug: 'contact',
    title: 'Contact',
    footerLabel: 'Contact',
    h1: 'Contact',
    description: 'Where to report a broken link, incorrect price or misleading trial label. Find the removal instructions and what to leave out of a report.',
    body: `
<p>For a broken link or a wrong label, give the public directory address and what needs changing. Account and payment issues go to the platform.</p>
${contactLine}
<h2>What to write</h2>
<ul>
<li><strong>A dead link or a wrong detail.</strong> Give the public directory address and tell us which label was wrong. Leave out private offer links, screenshots of your account and payment details.</li>
<li><strong>A removal.</strong> If you are the creator, the <a href="${h(slugs.removal)}">removal page</a> says what we need, so that nobody else can remove your entry.</li>
<li><strong>Listing permissions.</strong> The <a href="${h('creators')}">page for creators</a> explains how it works. It is free.</li>
<li><strong>Copyright.</strong> Please follow the steps on the <a href="${h('dmca')}">DMCA page</a>.</li>
<li><strong>Your data.</strong> The <a href="${h('privacy')}">privacy policy</a> lists your rights.</li>
<li><strong>An agency value.</strong> Send a link to the page that shows the right information.</li>
</ul>
<h2>What we cannot do</h2>
<p>We cannot pass messages on to a creator or cancel a subscription. If you gave card details to a fake site, contact your card issuer immediately${scamAdvice}. See the <a href="${h('safety-for-fans')}">safety guide</a>.</p>
<p>Never send us a password, a card number or an ID document. We do not need them for anything.</p>
<h2>How long it takes</h2>
<p>We respond to corrections within seven days. The seven days for removal start when we confirm the request.</p>`,
  },
  {
    slug: slugs.removal,
    title: 'Removal Requests',
    footerLabel: 'Removal',
    h1: 'Remove a listing',
    description: 'How a creator gets an entry removed: what to send, how we make sure it is you, how long it takes, and what we keep afterwards.',
    body: `
<p>If you’re listed here, you can request removal without giving a reason. We remove the listing within seven days of confirming your request and block it from returning.</p>
${contactLine}
<h2>What to send</h2>
<p>Give your handle and platform. We need a sign that the account is yours, such as a message from that account or a short note in its bio. Leave out your legal name, password and ID documents. See <a href="${h('contact')}">contact options</a> for corrections.</p>
<h2>What happens next</h2>
<ol>
<li>We put your handle on a block list. From then on, it is skipped whenever the site is built.</li>
<li>Your page, your card in every list and your place in the sitemap disappear with the next build.</li>
<li>The old page is no longer in the directory. Search engines may keep an older result until they revisit the address.</li>
</ol>
<h2>What we keep</h2>
<p>We keep a coded form of your platform and handle, a so-called hash. We need it to recognise your account if it turns up in our data again. We do not show it anywhere.</p>
<h2>Change instead of remove</h2>
<p>You can also ask us to hide only your city, take out the photo or change a link. The <a href="${h('creators')}">page for creators</a> lists what an entry can show.</p>
<h2>Someone else’s listing</h2>
<p>If a listing uses your photos or pretends to be you, tell us and we take it down while we look into it. For a formal copyright notice, use the <a href="${h('dmca')}">DMCA page</a>.</p>
${editorialNote}`,
  },
  {
    slug: 'dmca',
    title: 'DMCA and Takedown Notices',
    footerLabel: 'DMCA',
    h1: 'DMCA and takedown notices',
    description: 'How to send a copyright notice for this site, what it must contain, and what we do when we receive it.',
    body: `
<p>For a copyright complaint, identify your work and the exact page here that uses it. To remove your own listing, use the <a href="${h(slugs.removal)}">removal process</a> without filing a copyright notice.</p>
${contactLine}
<h2>What to include in a US copyright notice</h2>
<p>The US Copyright Office describes the elements of a notice under section 512${src('Copyright Office guidance', 'https://www.copyright.gov/512/')}.</p>
<ul>
<li>Identify the work you own or represent.</li>
<li>Describe the material you want removed and give its exact location on this site.</li>
<li>Give contact details so we can reply.</li>
<li>State that you believe in good faith that the use has no permission from the owner, their agent or the law.</li>
<li>Confirm that your information is accurate and state under penalty of perjury that you may act for the rights holder.</li>
<li>Include your physical or electronic signature.</li>
</ul>
<h2>What we can remove</h2>
<p>A profile photo can be removed separately from an entry. We can only act on material here. For a copy hosted elsewhere, contact that service directly. Please leave private account details and passwords out of your report.</p>
${editorialNote}`,
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    footerLabel: 'Privacy',
    h1: 'Privacy policy',
    description: 'Check what a visit may leave in your browser and server logs, what appears on a listing and how to request a change or removal.',
    body: `
<p>You can browse without an account, and we don’t track clicks on creator links. Visits can still leave records in browser history and server logs.</p>
<h2>Who is responsible</h2>
${operatorLine}
<p>You can reach us through the <a href="${h('contact')}">contact page</a>.</p>
<h2>When you visit</h2>
<p>Server logs may include a time, IP address, browser details and the address you requested, including the path to a directory entry. We can’t confirm how long those logs are kept. On the software page, filter choices and search words appear in the address bar. Keep personal information out of searches and check the address before sharing it.</p>
<h2>The 18+ question</h2>
<p>With JavaScript and storage available, your browser saves the time you confirmed your age. We use it to skip the prompt for 30 days. It can remain stored for longer. See <a href="${h('cookies')}">how to clear it</a>.</p>
<h2>When you follow a creator link</h2>
<p>The button opens the official page directly. We add no tracking code to the link. After that, the rules of the other site apply.</p>
<h2>When you write to us</h2>
<p>We keep your message as long as we need it to answer you, and as long as the law asks us to keep it.</p>
<h2>Creators’ data</h2>
<p>We show a creator’s name, handle, platform, links and categories because they agreed to it. A city or a photo needs a separate permission. Creators can withdraw their agreement at any time on the <a href="${h(slugs.removal)}">removal page</a>. We use a coded form of the platform and handle to prevent a removed entry returning.</p>
<h2>Your rights</h2>
<p>You can ask us what we store about you, have it corrected or deleted, object to its use, or ask for a copy. Use the contact page for these requests. Leave out passwords, ID scans and payment information.</p>
${editorialNote}`,
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    footerLabel: 'Cookies',
    h1: 'Cookies',
    description: 'This site sets no cookies. It saves one thing in your browser, your answer to the 18+ question. What that is and how to delete it.',
    body: `
<p>This directory sets no cookies. When your browser allows it, the age prompt stores a timestamp locally and uses it for 30 days without automatically deleting it.</p>
<h2>What is saved</h2>
<p>After you confirm you’re 18 or older, a script saves the time under <code>age18</code> in local storage. The site reads it on your device. It doesn’t send that value to us. After 30 days the prompt returns, and confirming again replaces the old value. If scripts or storage are blocked, you may see the prompt on each page.</p>
<h2>How to delete it</h2>
<p>Open your browser settings, look for site data and clear storage for this site. Reload the page to see the prompt again. Clearing site data can leave your browsing history intact, so check that separately on a shared device.</p>
<h2>After you leave this site</h2>
<p>If you click on a creator or a source, you are on another site, and it can set its own cookies. Its own rules apply there. We do not record the click.</p>
<h2>If this changes</h2>
<p>If we ever save anything else, we change this page and the <a href="${h('privacy')}">privacy policy</a> first.</p>
${editorialNote}`,
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    footerLabel: 'Terms',
    h1: 'Terms of use',
    description: 'The rules for using this directory: adults only, no connection to the platforms, no hosted content, and what we can and cannot promise.',
    body: `
<p>Use this directory only if you’re 18 or older and this content is legal where you live. We can’t guarantee a link still works or a promotion is open to you.</p>
<h2>What this site is</h2>
<p>A directory with links to creators’ own official pages, and guides for fans. Who runs it is on the <a href="${h('about')}">about page</a>. We are not part of OnlyFans or any other platform, and none of them approved this site. Platform names only describe where an account is.</p>
<h2>Links to other sites</h2>
<p>We do not control the sites we link to. A page can be closed, a price can change, and a trial can end after we opened the link. The price that you see on the platform is the one that counts. We don’t take subscription payments here. Check the provider and terms on the payment screen.</p>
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
${editorialNote}`,
  },
  {
    slug: 'update-policy',
    title: 'Update Policy',
    footerLabel: 'Update policy',
    h1: 'Update policy',
    description: 'What a link check date means, how we treat missing or old dates when we build the trial list, and how to ask for a correction.',
    body: `
<p>A link check records when a link was opened. We omit trial links without a valid check in the 30 days up to the build date, but even a link checked today can expire.</p>
<h2>Dates on a creator’s entry</h2>
<ul>
<li><strong>First date on record</strong> comes from the roster. If no creation date was supplied, it can be an edit date.</li>
<li><strong>Entry date</strong> is the date recorded for the latest version of the entry. It does not mean that we checked the person.</li>
<li><strong>Links last opened</strong> is the date of the last recorded link check. Unknown means the record has no usable date.</li>
</ul>
<h2>Trial links</h2>
<p>For a list built on 29 December, a check on 29 November is exactly 30 days old and still counts. A check on 28 November is too old. Missing, invalid and future dates also fail. Free and paid page links can remain with an unknown check date. There’s no fixed schedule for new entries. A change on the platform won’t show here until a new build. A trial can still end earlier, so read the offer on the creator’s page before you accept it. The <a href="${h(slugs.trials)}">free trials page</a> lists what to look for.</p>
<h2>Sources in our guides</h2>
<p>Behind every statement about a platform is a link and the day we read it. If a platform changes a rule after that day, our text can be out of date. If the terms differ, pause and ask the platform before you pay.</p>
<h2>Agency values</h2>
<p>Each known term on the <a href="${h('creators/management')}">agency page</a> has its own source and date. When the formula changes, the version number changes with it, and the change applies to every agency. See <a href="${h(slugs.method)}#agency-scores">how the score is made</a>.</p>
<h2>Mistakes</h2>
<p>If you find one, use the <a href="${h('contact')}">contact page</a>. We respond to correction requests within seven days. We remove a listing within seven days of confirming the creator’s request.</p>
${editorialNote}`,
  },
];

/** /llms.txt: the facts above plus the pages worth reading, as plain text. */
export function llmsTxt(site: Site): string {
  const root = `${site.config.siteUrl}/`;
  const link = (slug: string, label: string): string => `- [${label}](${root}${slug ? `${slug}/` : ''})`;
  return [
    `# ${site.config.siteName}`, '', `> ${FACTS[0]![1]}`, '', `Last checked: ${CHECKED_ON}`, '',
    '## Facts', '', ...FACTS.slice(1).map(([q, a, source]) => `- ${q} ${a}${source ? ` ([${source[0]}](${source[1]}), checked ${CHECKED_ON})` : ''}`), '',
    '## Pages', '',
    link('', 'What is free on OnlyFans'), link(slugs.free, 'Free pages'), link(slugs.trials, 'Free trials'), link('safety-for-fans', 'Scams and safety for fans'),
    ...site.articles.map((a) => `- [${a.h1}](${a.url})`), link('creators', 'For creators'), link(slugs.method, 'How we verify'), link('update-policy', 'Link dates'), link('contact', 'Report an issue'), link(slugs.removal, 'Request removal'), link('about', 'About'), link('facts', 'Facts and sources'), '',
    '## Sources', '', '- [OnlyFans terms](https://onlyfans.com/terms)', '- [Fansly subscriptions](https://help.fansly.com/en/articles/12314322-managing-subscriptions)', '- [Fanvue subscriptions](https://help.fanvue.com/en/articles/7860795-how-do-fanvue-subscriptions-work)', '',
  ].join('\n');
}
