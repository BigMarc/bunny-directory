// The two articles that stay (PLAN.md): authored English, every statement about a platform with its source.
import type { Article } from '@directory/core/site/types.ts';
import { slugs } from './slugs.ts';
import { h, onlyfansTerms } from './sources.ts';

const author = process.env.AUTHOR_NAME?.trim();
const byline = author ? { author } : { author: 'Editorial team, Free OnlyFans Creators', authorHref: `${h('about')}#editorial-team` };
const PUBLISHED = '2026-09-10';
const MODIFIED = '2026-12-29';

export const articles: Article[] = [
  {
    slug: 'onlyfans-search-not-working',
    title: 'OnlyFans Search Not Working? What to Check First',
    description: 'Check a creator’s exact handle, find the official page and spot a changed offer. A missing search result alone cannot tell you why a page is unavailable.',
    excerpt: 'What to do when search comes up empty, a creator’s link fails or the page opens without the trial you expected.',
    published: PUBLISHED,
    modified: MODIFIED,
    ...byline,
    body: `
<p>Try the creator’s exact handle or open the profile link they share publicly. A missing search result alone cannot tell you whether the account has closed or a free offer has ended.</p>
<h2>Check the address before you sign in</h2>
<p>On your phone, tap the address bar to see the whole address. OnlyFans identifies <strong>www.onlyfans.com</strong> as its website${onlyfansTerms}. Compare the handle on the page with the one the creator shared. A familiar display name or photo alone can point you to the wrong account.</p>
<p>If someone sends you a sign-in link, open the platform yourself instead. Never give a finder site your password, a verification code or your card details to reveal a search result. The <a href="${h('safety-for-fans')}#check-link">address check</a> shows how a misleading link can look on a small screen.</p>
<h2>What did you see?</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="Troubleshooting a missing profile or offer"><table>
<caption>Checks you can make without buying a subscription</caption>
<thead><tr><th scope="col">What you see</th><th scope="col">What to try</th></tr></thead>
<tbody>
<tr><th scope="row">No search icon</th><td>Look for a current link on a public profile you already trust. You can check the address without paying to follow anyone.</td></tr>
<tr><th scope="row">Several similar names</th><td>Compare the handle character by character, including dots, numbers and underscores. If you cannot tell which is right, stop.</td></tr>
<tr><th scope="row">The old address fails</th><td>Check whether the creator has shared a newer link. If the page says access is restricted, respect that decision.</td></tr>
<tr><th scope="row">The page opens but the trial is missing</th><td>Check the original claim deadline and the terms for your account. Leave a paid offer unconfirmed if you expected a trial.</td></tr>
</tbody></table></div>
<h2>Did you find the right account but a different price?</h2>
<p>Suppose a creator shares a limited trial on Monday. You save the ordinary profile address and return on Friday to find a price. The address and handle can both be right even if the offer has closed or you no longer qualify. Only the terms shown to you can settle what you would pay.</p>
<p>Use the <a href="${h(slugs.trials)}#check-offer">offer checklist</a> before accepting. If you want to avoid a recurring charge, compare <a href="${h(slugs.free)}">free subscriptions and optional purchases</a>. If our label is wrong, <a href="${h('contact')}">report the directory page</a>. Leave out private trial codes and account screenshots.</p>
<p class="src"><a href="${h('contact')}">Suggest a correction</a> · <a href="${h('update-policy')}">How we date our sources</a></p>`,
  },
  {
    slug: 'is-onlyfans-anonymous-billing-privacy',
    title: 'Is OnlyFans Anonymous? What Others Can See',
    description: 'A free page can still leave a trace on a shared device. Check who can see your profile, payment alerts and statement before you subscribe.',
    excerpt: 'A display name can keep your real name out of a chat. What about email, shared devices and a card statement?',
    published: PUBLISHED,
    modified: MODIFIED,
    ...byline,
    body: `
<p>No, a display name cannot guarantee anonymity on OnlyFans. Even on a free page, a reused handle, a message or an email notification could identify you.</p>
<h2>What does OnlyFans know about me?</h2>
<p>OnlyFans requires an account. Its terms describe registering with an email address, username and password or signing in through an approved third party. Depending on where you live, additional age checks may apply${onlyfansTerms}.</p>
<p>If you see a request for identity documents, first <a href="${h('safety-for-fans')}#check-link">check the platform address</a>. Never send an ID to a creator or to this directory to unlock a page.</p>
<h2>Can a creator recognise me?</h2>
<p>We cannot confirm every field a creator sees. Start with what you choose to share. A handle you use elsewhere, a familiar profile photo or the name of your workplace in a message can connect two accounts. Read your profile and any message as if the recipient already knew you.</p>
<h2>What appears on a bank statement?</h2>
<p>We cannot confirm the exact wording your bank will show for an OnlyFans payment. If you share a card or account, assume another account holder could see the amount, date and transaction details. Ask your issuer about statements and alerts before paying if that matters to you.</p>
<p>OnlyFans treats pay-per-view purchases separately from a subscription${onlyfansTerms}. Suppose you follow for $0 and later unlock a $6 post. Your subscription still costs $0, but you have made a $6 purchase before any taxes or fees. Check <a href="${h(slugs.free)}">what’s included on a free page</a> before opening a priced item.</p>
<h2>What should I check on a shared device or account?</h2>
<ol>
<li><strong>Shared devices.</strong> Check who can open your email, see lock-screen alerts or use the signed-in browser. Sign out when you finish.</li>
<li><strong>Future payments.</strong> Check the <a href="${h(slugs.trials)}#renewal">renewal amount and how to cancel</a>. A zero total today cannot tell you whether there will be a payment next month.</li>
<li><strong>Existing charges.</strong> If a payment surprised you, <a href="${h('safety-for-fans')}#unexpected-charge">check the charge</a> with the platform or your card issuer. Keep the receipt private.</li>
</ol>
<h2>What about this directory?</h2>
<p>You can read these guides without an account here. Our <a href="${h('privacy')}">privacy policy</a> covers server logs, and the <a href="${h('cookies')}">cookie notice</a> explains how the age prompt uses browser storage.</p>
<p class="src"><a href="${h('contact')}">Suggest a correction</a> · <a href="${h('update-policy')}">How we date our sources</a></p>`,
  },
];
