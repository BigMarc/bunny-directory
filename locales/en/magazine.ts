// Magazine articles: authored English, answers to what fans ask in forums (BLOG-RESEARCH.md, 2026-12-30).
// Every statement about a platform or a law carries its source and the date it was read.
import type { Article } from '@directory/core/site/types.ts';
import { costGuides } from './guides-cost.ts';
import { leavingGuides } from './guides-leaving.ts';
import { moneyGuides } from './guides-money.ts';
import { safetyGuides } from './guides-safety.ts';
import { byline, fansly, fanvue, footer, G as A, NEW, READ } from './guide-kit.ts';
import { slugs } from './slugs.ts';
import { ext, h, src } from './sources.ts';

const PUBLISHED = '2026-09-10';
const MODIFIED = '2026-12-30';

const ftcDispute = src('FTC: disputing credit card charges', 'https://consumer.ftc.gov/articles/using-credit-cards-and-disputing-charges', READ);
const ftcLost = src('FTC: lost or stolen cards', 'https://consumer.ftc.gov/articles/lost-or-stolen-credit-atm-and-debit-cards', READ);
const fos = src('Financial Ombudsman Service', 'https://www.financial-ombudsman.org.uk/consumers/complaints-can-help/credit-borrowing-money/goods-services-bought-credit', READ);
const ftcPhishing = src('FTC phishing advice', 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams', READ);
const ncsc = src('NCSC', 'https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-email', READ);
const ftcMalware = src('FTC malware advice', 'https://consumer.ftc.gov/articles/malware-how-protect-against-detect-and-remove-it', READ);
const usc106 = src('17 U.S.C. § 106', 'https://www.law.cornell.edu/uscode/text/17/106', READ);
const usc504 = src('17 U.S.C. § 504', 'https://www.law.cornell.edu/uscode/text/17/504', READ);
const usc1201 = src('17 U.S.C. § 1201', 'https://www.law.cornell.edu/uscode/text/17/1201', READ);
const cdpa16 = src('Copyright, Designs and Patents Act 1988, s. 16', 'https://www.legislation.gov.uk/ukpga/1988/48/section/16', READ);
const cdpa17 = src('Copyright, Designs and Patents Act 1988, s. 17', 'https://www.legislation.gov.uk/ukpga/1988/48/section/17', READ);
const osa12 = src('Online Safety Act 2023, s. 12', 'https://www.legislation.gov.uk/ukpga/2023/50/section/12', READ);
const fanvueTrial = src('Fanvue help', 'https://help.fanvue.com/en/articles/7860789-how-do-i-create-a-free-trial-link', READ);
const osa61 = src('Online Safety Act 2023, s. 61', 'https://www.legislation.gov.uk/ukpga/2023/50/section/61', READ);

export const articles: Article[] = [
  {
    slug: 'onlyfans-refund-chargeback-for-fans',
    title: 'Charged by OnlyFans? When You Can Get Your Money Back',
    description: 'A charge you didn’t authorise, the wrong amount or a purchase never delivered can be disputed with your card issuer. US and UK deadlines, and what to keep.',
    excerpt: 'Wrong amount, double charge, a post that never opened or a payment you never made: what your card issuer must do, and by when.',
    published: NEW,
    modified: NEW,
    ...byline,
    body: `
<p>If a charge is one you didn’t authorise, the wrong amount, or for something you paid for and never received, you can dispute it with your card issuer. In the US, a credit card dispute has to reach the issuer within 60 days after the first bill with the error was sent to you${ftcDispute}. In the UK, ask your bank for a chargeback, usually within around 120 days${fos}.</p>
<p>A renewal you agreed to and forgot to cancel is a different case. Ask the platform about it, and read its own refund terms before you pay again. This guide covers the rules for your card, not any platform’s refund policy. For two platforms we did read the policy: <a href="${A.refunds}">Fansly and Fanvue refund rules</a>.</p>
<h2>Which charges can I dispute?</h2>
<p>Under the US Fair Credit Billing Act, billing errors include charges you didn’t make, a wrong date or amount, and things you didn’t accept or that weren’t delivered as agreed${ftcDispute}. For a fan, that can mean:</p>
<ul>
<li>a payment on a card you never used on the site;</li>
<li>a second charge for the same subscription;</li>
<li>a price that differs from the one shown when you paid;</li>
<li>a locked post or message you paid for that never opened.</li>
</ul>
<p>Rule out the ordinary causes first. A higher amount can be <a href="${A.charge}">tax, a fee or currency conversion on top of the price</a>. A post that stays locked can have <a href="${A.locked}">a cause you can fix yourself</a>.</p>
<h2>How long do I have, and what must the issuer do?</h2>
<p>Write to the issuer’s billing-error address so that your letter arrives within 60 days after the first bill with the error was sent. The issuer must acknowledge it in writing within 30 days, unless the problem is already resolved, and must resolve the dispute within 90 days. Meanwhile you can withhold payment on the disputed amount and related charges${ftcDispute}.</p>
<h2>I paid with a debit card. Am I covered?</h2>
<p>For payments you didn’t authorise, yes, but how much you could lose depends on how fast you report. If someone used your card number while you still had the card, you aren’t responsible for transactions you didn’t authorise if you report them within 60 calendar days after your statement is sent${ftcLost}. If the card itself was lost or stolen:</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Debit card losses by reporting time"><table class="costs">
<caption>Most you might lose on a lost or stolen debit card, US</caption>
<thead><tr><th scope="col">You report it</th><th scope="col">Most you might lose</th></tr></thead>
<tbody>
<tr><th scope="row">Before any unauthorised charge</th><td style="--v:0">$0</td></tr>
<tr><th scope="row">Within 2 business days</th><td style="--v:10">$50</td></tr>
<tr><th scope="row">After 2 business days, within 60 calendar days after the statement</th><td style="--v:100">$500</td></tr>
<tr><th scope="row">More than 60 calendar days after the statement</th><td>All the money taken, and possibly more</td></tr>
</tbody></table></div>
<p>On a credit card, the most you might be responsible for after unauthorised use is $50${ftcLost}.</p>
<h2>I’m in the UK. Can my bank help?</h2>
<p>Possibly, through a chargeback. It covers payments by debit or credit card, and you usually have around 120 days to raise one about goods or services. Your bank doesn’t have to raise a chargeback, and each card scheme has its own rules${fos}.</p>
<p>Section 75 of the Consumer Credit Act is a separate claim for credit card purchases with a cash price of more than £100 and up to £30,000, so it doesn’t cover a single purchase of £100 or less${fos}. If you disagree with your bank’s answer, you can take the complaint to the Financial Ombudsman Service.</p>
<h2>What should I keep before I dispute?</h2>
<ol>
<li>The payment line: amount, date and the merchant name exactly as your statement shows it. A Fanvue payment can appear as <a href="${A.shift}">Shift Holdings Ltd</a>${fanvue.statement}.</li>
<li>A screenshot of the price you agreed to and, if it applies, of the item that never opened.</li>
<li>Your messages with the platform’s support, with their dates.</li>
</ol>
<p>Keep all of it private. Never send card details or account screenshots to this directory or to anyone who contacts you offering to get the money back.</p>
<h2>How do I stop the next payment?</h2>
<p>Disputing a charge and cancelling a subscription are separate steps. Turn off renewal on the platform and keep the confirmation: <a href="${h(slugs.trials)}#renewal">where to check renewal and cancellation</a>. For Fansly and Fanvue, <a href="${A.cancel}">the cancelling steps</a> are in a separate guide. A UK contract made on or after 1 January 2027 comes with renewal reminders and cooling-off periods: <a href="${A.uk}">UK subscription rules from 2027</a>.</p>
<p>If the charge came after you gave card details to a fake “free” site, follow the <a href="${h('safety-for-fans')}#unexpected-charge">steps for a scam payment</a>. If an email told you about the charge, <a href="${A.email}">check that the email is real</a> before you click anything in it.</p>
${footer}`,
  },
  {
    slug: 'onlyfans-email-real-or-scam',
    title: 'Is This OnlyFans Email Real? What to Do Without Clicking',
    description: 'Don’t click its link. Open the site yourself and check your subscriptions and payments there. How to spot a fake email, and where to report it in the US or UK.',
    excerpt: 'A renewal notice, a failed payment or an account you never opened: how to check an email without using its link.',
    published: NEW,
    modified: NEW,
    ...byline,
    body: `
<p>You can’t tell from the email alone, so don’t use its link or button. Open the site yourself, sign in and look at your subscriptions and payments: if nothing there matches the email, it gives you no reason to act.</p>
<h2>What does a fake email look like?</h2>
<p>A common sign is a claim that there is a problem with your account or your payment information, with an invitation to click a link and update your payment details${ftcPhishing}. The name shown as the sender proves nothing. You can open the full sender address, but even a convincing one is no reason to click.</p>
<p>Two kinds of message need more than deleting. If it asks you to pay someone directly, read <a href="${A.offPlatform}">what you risk by paying outside the platform</a>. If it threatens to share images or to tell people about your account, don’t reply: <a href="${A.blackmail}">what to do about online blackmail</a>.</p>
<p>On a phone, a link’s real destination is easy to miss. If you have already opened it, <a href="${h('safety-for-fans')}#check-link">check the address in the address bar</a> before you type anything.</p>
<h2>I don’t have an account. Why did I get this?</h2>
<p>We can’t tell from outside. It may be a scam sent to many addresses, or someone may have typed your address, by mistake or on purpose. Don’t click it and don’t reply with personal details.</p>
<h2>What if someone opened an account with my email?</h2>
<p>Contact the platform through its own website, not through the email. Secure your email account first: change its password and turn on two-factor sign-in if your provider offers it. Then check your card statement for payments you don’t recognise. If you find one, read <a href="${A.refund}">how to dispute a charge with your card issuer</a>.</p>
<h2>I clicked the link or entered my password. What now?</h2>
<p>From a trusted device, change the password on the real site and anywhere else you used it. Links and attachments in phishing emails can install malware, so run a security scan${ftcMalware}. If you entered card details, call your card issuer on the number printed on the card. For an account on Fansly or Fanvue, follow <a href="${A.hacked}">the first steps for a hacked fan account</a>.</p>
<h2>Where do I report it?</h2>
<p>In the US, forward the email to the Anti-Phishing Working Group at reportphishing@apwg.org and report it to the FTC at ${ext('ReportFraud.ftc.gov', 'https://reportfraud.ftc.gov/')}${ftcPhishing}. In the UK, forward it to report@phishing.gov.uk${ncsc}. Then delete it.</p>
<h2>Can a real email give me away?</h2>
<p>Yes, if others can read your inbox or see your lock screen. Check <a href="${A.privacy}">what emails, alerts and statements can reveal</a>.</p>
${footer}`,
  },
  {
    slug: 'onlyfans-leaks-legal-safe',
    title: 'Are OnlyFans Leak Sites and Unlock Apps Legal or Safe?',
    description: 'Saving or sharing leaked posts copies a creator’s work, which US and UK law reserve to the copyright owner. Leak sites and unlock apps also risk malware.',
    excerpt: 'What copyright law says about saving and sharing leaked posts, what “unlock” tools promise, and why they put your device at risk.',
    published: NEW,
    modified: NEW,
    ...byline,
    body: `
<p>Saving or sharing posts from them isn’t legal, and the sites aren’t safe. A leaked post is copied without the creator’s permission, which infringes copyright under UK law${cdpa16}, and the FTC warns against downloading free things from unfamiliar websites because of malware${ftcMalware}.</p>
<h2>What rights does a creator have?</h2>
<p>In the US, the copyright owner has the exclusive right to reproduce the work in copies, to distribute copies to the public and to display it publicly${usc106}. In the UK, copying the work, issuing copies to the public and communicating it to the public are acts restricted by copyright${cdpa16}.</p>
<h2>Is saving a leaked photo or video copying?</h2>
<p>Yes. UK law restricts copying of every kind of copyright work. For a photo, copying includes storing it in any medium by electronic means; for a video, it includes making a photograph of any substantial part of an image in it${cdpa17}. Downloading either to your phone makes a copy, and posting it elsewhere communicates it to the public, another restricted act${cdpa16}.</p>
<h2>Is just watching illegal?</h2>
<p>We can’t give a sourced answer that holds in every country, so we don’t claim one. The rules above cover copying, storing and sharing, which is what a leak site does with every file.</p>
<h2>What can copying cost?</h2>
<p>In a US copyright case, a court can award statutory damages of $750 to $30,000 per work, and up to $150,000 if the infringement was wilful${usc504}. A court decides the amount. It is not a fixed fine.</p>
<h2>What about apps that “unlock” paid posts?</h2>
<p>US law says that no person shall circumvent a technological measure that effectively controls access to a protected work${usc1201}. Getting past a paywall without paying is exactly what these tools advertise. A tool that asks for your login also gets your account.</p>
<h2>Can a leak site infect my phone?</h2>
<p>It can. The FTC advises against using unfamiliar websites to download free things such as films and shows, and warns that links and attachments in phishing emails can install malware${ftcMalware}. Signs include a device that slows down, freezes or crashes, or a browser that keeps taking you to sites you didn’t choose.</p>
<p>If that happens, run a security scan, change your passwords and turn on two-factor authentication${ftcMalware}. If you also gave card details, follow the <a href="${h('safety-for-fans')}#unexpected-charge">steps for a payment to a fake site</a>.</p>
<h2>How can I see something for free without the risk?</h2>
<p>Use what creators offer themselves. A <a href="${h(slugs.free)}">free page</a> costs nothing to follow, and a <a href="${h(slugs.trials)}">free trial</a> opens a paid page for a limited time. We don’t link to leaked content and we don’t host any.</p>
<p>If someone threatens to leak private images of you, that is blackmail, not a copyright question: <a href="${A.blackmail}">what to do, and who helps</a>.</p>
${footer}`,
  },
  {
    slug: 'is-onlyfans-anonymous-billing-privacy',
    title: 'Is OnlyFans Anonymous? What Creators and Your Bank See',
    description: 'No. Your payments, email alerts and a reused username can point to you, even on a free page. What a creator, your bank and a UK age check can see.',
    excerpt: 'A display name hides little. What a creator, your bank statement, your inbox and a UK age check can reveal.',
    published: PUBLISHED,
    modified: MODIFIED,
    ...byline,
    body: `
<p>No. You need an account to follow anyone, and anything you buy needs card details, so your inbox, your card statement and anyone using your device can show that you use it.</p>
<h2>What does OnlyFans know about me?</h2>
<p>At least what you give it: the details you sign up with and the card details for anything you buy. For the rest, read its privacy policy. Following a <a href="${h(slugs.free)}">free page</a> still means signing in to that account.</p>
<p>If you see a request for identity documents, first <a href="${h('safety-for-fans')}#check-link">check the platform address</a>. Never send an ID to a creator or to this directory to unlock a page.</p>
<h2>What can a creator find out about me?</h2>
<p>Whatever your profile and your messages show. We could not confirm every field a creator sees, so assume they can read anything you write. A handle you use elsewhere, a familiar profile photo or your workplace mentioned in a chat can connect two accounts.</p>
<h2>What shows on my bank or card statement?</h2>
<p>A payment, with a merchant name, the amount and the date. We cannot confirm the exact merchant wording your bank will show. Your card issuer can tell you how a merchant appears on your statement. For Fanvue, the names are documented: <a href="${A.shift}">FANVUE or SHIFT HOLDINGS LTD</a>${fanvue.statement}.</p>
<p>If you share a card or an account, assume the other holder can see each payment. A free subscription doesn’t mean nothing appears: a post or message you buy on that page is a payment like any other. Thinking of wallet credit or a gift card instead of a card payment? Read <a href="${A.wallet}">what wallet credit costs and why it can’t be paid back out</a> first.</p>
<h2>Will emails or notifications give me away?</h2>
<p>They can. Account emails go to the address you registered with, and app notifications can appear on a locked phone. Check who can open that inbox, and turn off lock-screen previews if others see your phone.</p>
<p>An email about a renewal or a failed payment can also be fake. <a href="${A.email}">Check an OnlyFans email without clicking it</a>.</p>
<h2>Why am I asked for a selfie or ID in the UK?</h2>
<p>Because UK law requires it on many adult services. The Online Safety Act lists pornographic content as “primary priority content”${osa61}. A platform where users share content, and which doesn’t ban such content for everyone, must use age verification or age estimation that is highly effective at telling whether a user is under 18${osa12}. Other countries and some US states have their own rules: <a href="${A.ageCheck}">why fan sites ask for a selfie, who runs the check and what is kept</a>.</p>
<p>Do any check only on the official site or app you opened yourself. Never send an ID or a selfie to a creator, to this directory or to a site that promises to unlock a page.</p>
<h2>What should I check on a shared device or account?</h2>
<ol>
<li><strong>Shared devices.</strong> Check who can open your email, see lock-screen alerts or use the signed-in browser. Sign out when you finish.</li>
<li><strong>Future payments.</strong> Check the <a href="${h(slugs.trials)}#renewal">renewal amount and how to cancel</a>. A zero total today can’t tell you whether a payment is due next month.</li>
<li><strong>Charges you didn’t expect.</strong> Compare them with your payment history, then read <a href="${A.refund}">when you can dispute a charge</a>. Keep receipts private.</li>
<li><strong>Leaving for good.</strong> On Fansly and Fanvue, deleting the account stops future payments but refunds nothing already paid${fansly.del}${fanvue.del}. See <a href="${A.del}">how to delete a Fansly or Fanvue account</a>.</li>
</ol>
<h2>Does this directory know who I am?</h2>
<p>No account is needed to read these guides. Our <a href="${h('privacy')}">privacy policy</a> covers server logs, and the <a href="${h('cookies')}">cookie notice</a> explains how the age prompt uses browser storage.</p>
${footer}`,
  },
  {
    slug: 'onlyfans-search-not-working',
    title: 'OnlyFans Search or Link Not Working? Find the Real Page',
    description: 'Use the creator’s exact handle on onlyfans.com. A trial link can expire while the page still exists, and lookalike profiles copy names and photos.',
    excerpt: 'Search comes up empty, a link fails or the page opens without the trial you expected: what each case means.',
    published: PUBLISHED,
    modified: MODIFIED,
    ...byline,
    body: `
<p>Look for the creator’s exact handle on the platform, or open the link they share on a profile they control. A missing search result can’t tell you whether the account closed, the free offer ended or you found a copy.</p>
<h2>Is this the official address?</h2>
<p>On your phone, tap the address bar to see the whole address. The part before the first single slash must end in <strong>onlyfans.com</strong>; an address such as onlyfans.com.example.net belongs to a different site. Then compare the handle on the page with the one the creator shared.</p>
<p>If someone sends you a sign-in link, open the platform yourself instead. Never give a finder site your password, a verification code or your card details to reveal a search result. The <a href="${h('safety-for-fans')}#check-link">address check</a> shows how a misleading link can look on a small screen.</p>
<h2>What did you see?</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="Troubleshooting a missing profile or offer"><table class="costs">
<caption>Checks you can make without buying a subscription</caption>
<thead><tr><th scope="col">What you see</th><th scope="col">What to try</th></tr></thead>
<tbody>
<tr><th scope="row">No search result</th><td>Look for a current link on a public profile you already trust. You can check the address without paying to follow anyone.</td></tr>
<tr><th scope="row">Several similar names</th><td>Compare the handle character by character, including dots, numbers and underscores. If you can’t tell which one is right, stop.</td></tr>
<tr><th scope="row">The old address fails</th><td>Check whether the creator has shared a newer link. If the page says access is restricted, respect that decision.</td></tr>
<tr><th scope="row">The page opens but the trial is missing</th><td>Check the original claim deadline and the terms for your account. Leave a paid offer unconfirmed if you expected a trial.</td></tr>
</tbody></table></div>
<p>Found the page and paid, but the posts stay locked? That is a different problem: <a href="${A.locked}">the checks to run before you pay again</a>.</p>
<h2>Is this profile fake?</h2>
<p>If its handle differs by even one character from the one the creator shares, treat it as a different account. A display name and photos are easy to copy, so they prove nothing on their own.</p>
<p>Stop if an account asks you to pay outside the platform, move to another app or send a code. An email that sends you to a profile deserves the same caution: <a href="${A.email}">check whether an OnlyFans email is real</a>.</p>
<h2>Why does the trial link no longer work?</h2>
<p>A trial link can expire or run out of uses while the page itself still exists. Fanvue, for example, lets creators set both limits separately from the length of access${fanvueTrial}.</p>
<p>Suppose a creator shares a limited trial on Monday. You save the ordinary profile address and return on Friday to find a price. The address and handle can both be right even though the offer has closed or you no longer qualify. Only the terms shown to you can settle what you would pay.</p>
<p>Use the <a href="${h(slugs.trials)}#check-offer">offer checklist</a> before you accept anything. If you want to avoid a recurring charge, compare <a href="${h(slugs.free)}">free subscriptions and optional purchases</a>. If our label is wrong, <a href="${h('contact')}">report the directory page</a>, leaving out private trial codes and account screenshots.</p>
${footer}`,
  },
  ...costGuides,
  ...leavingGuides,
  ...moneyGuides,
  ...safetyGuides,
];
