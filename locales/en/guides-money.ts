// Magazine, cluster "Paying and getting money back" (overview: the magazine index). Fan side only.
// Card-issuer rights stay on the refund guide in magazine.ts; these pages cover the platforms' own rules.
import type { Article } from '@directory/core/site/types.ts';
import { fansly, fanvue, footer, G, hub, law, meta, table } from './guide-kit.ts';

const overview = `<a href="${hub.magazine}">all guides on paying and getting money back</a>`;

export const moneyGuides: Article[] = [
  {
    slug: 'wallet-credit-gift-card-crypto',
    title: 'Fansly and Fanvue Wallet Credit',
    description: 'Wallet money can’t be paid back out. Fansly takes $5 a month from an unused account’s wallet, Fanvue credits expire, and a gift card gives about 65%.',
    excerpt: 'Money paid in can’t come back out, and it can shrink before you spend it. The numbers for wallets, gift cards and crypto.',
    ...meta,
    body: `
<p>Money you pay into a Fansly or Fanvue wallet can’t be paid back out. It can also shrink before you spend it: Fansly takes $5 a month from the wallet of an unused account, and Fanvue credits you bought expire after 24 months without activity.</p>
<h2>What is a wallet for?</h2>
<p>It is a balance you load in advance and spend on the platform. On Fansly you can add up to $500 per top-up from preset amounts. A purchase is paid in full from one source, and the wallet is used first for tips and small purchases when it holds enough${fansly.wallet}. On Fanvue, wallet credits unlock pay-per-view posts and messages, and you can top up by card, Apple Pay, PayPal or cryptocurrency${fanvue.methods}.</p>
<h2>Can I get wallet money back?</h2>
<p>No. Fansly’s wallet top-ups are final and non-refundable${fansly.refund}. Fanvue credits have no cash value: they can’t be cashed out, refunded or moved to another account, even if your account is closed${fanvue.methods}.</p>
<h2>Does a wallet balance expire?</h2>
${table('What happens to an unused wallet balance', 'An unused balance, by platform', ['', 'Fansly', 'Fanvue'], [
    ['Balance you paid in', '$5 a month is taken once the account counts as inactive', 'Expires after 24 months of inactivity'],
    ['Promotional credit', 'The help page doesn’t say', 'Expires after 90 days, unless the offer says otherwise'],
    ['Which money is spent first', 'The wallet, if it covers the whole amount. On larger purchases, check that Wallet Balance is selected', 'Your oldest credits'],
  ])}
<p>Sources: Fansly on the wallet${fansly.wallet} and on the inactive charge${fansly.inactive}; Fanvue on credits${fanvue.methods}.</p>
<p>Fansly applies the charge when an account has been unused “for an extended period”. Its help page doesn’t say how long that is and points to the Terms of Service. The $5 is taken only from the wallet, never from your saved payment method, and repeats monthly until the balance reaches $0 or you log back in. Logging in from time to time, buying something or keeping an active subscription avoids it${fansly.inactive}.</p>
<p>Worked example: you leave $25 in a Fansly wallet and stop logging in. Once the account counts as inactive, five monthly charges of $5 bring it to $0. Nothing more can be taken after that.</p>
<h2>What is a store gift card worth?</h2>
<p>On Fansly, typically about 65% of its value. The exchange runs through a partner, PayGarden, which makes you an offer, and you see the exact amount before you accept${fansly.giftCard}. At that rate a $50 card puts about $32.50 in the wallet, and $17.50 is gone.</p>
<p>The exchange is final, the card can’t be used again, and most brands need at least $10 left on the card. PayGarden takes US store cards. A prepaid Visa or Mastercard gift card is added as a regular card instead${fansly.giftCard}. Fanvue doesn’t accept store gift cards or vouchers. It takes prepaid Visa and Mastercard cards if the billing details are entered correctly and the balance covers the payment, currency conversion included${fanvue.methods}.</p>
<h2>What should I know before a crypto top-up?</h2>
<p>That it can’t be undone. On Fansly, a crypto payment can’t be cancelled or reversed once sent. The wallet is credited with what actually arrives, so fees or a different amount change your balance, and each deposit has a time limit${fansly.crypto}. Check the address, the coin and the network before you send.</p>
<h2>Who may I give a gift card number to?</h2>
<p>Nobody. Enter it only on the platform’s own payment page. Fansly says never to send a full gift card number or PIN to anyone, including its own Support${fansly.giftCard}. Fansly Gift Codes are promotional codes that are not for sale, and any site selling them is not affiliated with Fansly${fansly.giftCode}. If a person asks for a card code, read <a href="${G.offPlatform}">what paying a creator outside the platform risks</a>.</p>
<h2>Should I use a wallet at all?</h2>
<p>Load only what you will spend soon, and check <a href="${G.charge}">the total on the payment screen</a> as you would with a card. Fansly says a loaded wallet helps prevent declined transactions${fansly.wallet}. If your card is the problem on Fanvue, start with <a href="${G.declined}">why a card is declined</a>. Spend the balance before you <a href="${G.del}">delete an account</a>.</p>
<p>Next step: ${overview}.</p>
${footer}`,
  },
  {
    slug: 'card-declined-fanvue',
    title: 'Card Declined on Fanvue: Fixes',
    description: 'Fanvue’s error message shows what kind of refusal it is. Which errors you can fix yourself, which need your bank and which need another card.',
    excerpt: 'Fanvue’s payment errors, sorted by who can fix them: you, your bank, or only a different card.',
    ...meta,
    body: `
<p>The error message Fanvue shows tells you what kind of refusal it is, and each kind has its own fix. For a generic refusal, Fanvue receives no specific reason from your bank, so only the bank can tell you why. Before you call it, check three things: the card is a Visa or Mastercard, it hasn’t expired, and it has enough funds${fanvue.declined}.</p>
<h2>Which errors can I fix myself?</h2>
${table('Fanvue payment errors you can fix', 'Errors you can fix', ['The error says', 'What to do'], [
    ['Insufficient funds, or limit exceeded', 'Add funds or use another card'],
    ['Invalid CVV, or wrong expiry date', 'Check the card details and try again'],
    ['Address verification failure (AVS)', 'Make the billing name and address match exactly what your card issuer holds, postcode included'],
    ['3D Secure timeout', 'Try again and finish your bank’s prompt, which is open for about 2 minutes. Keep the payment window open'],
    ['Too many payment failures', 'Wait 10 minutes. The block lifts automatically'],
    ['Invalid or expired card', 'Add a new, active card in Settings'],
  ])}
<h2>Which errors need my bank?</h2>
${table('Fanvue payment errors that involve your bank', 'Errors that involve your bank', ['The error says', 'What to do'], [
    ['Declined by the authorisation system', 'Ask your bank to approve payments to Fanvue. You may need its fraud team'],
    ['Declined due to suspected fraud', 'The same: your bank blocked it for unusual activity'],
    ['Strong Customer Authentication required', 'Approve the payment in your banking app or enter the one-time code'],
    ['Account blocked, or card blocked', 'Contact your bank, or try another card'],
    ['Lost or stolen card', 'Use another card. If the flag is a mistake, your bank has to lift it'],
  ])}
<p>If 3D Secure keeps failing although you finish it in time, ask your bank whether 3D Secure is active on the card. Some German banks need a separate authentication app for it${fanvue.declined}.</p>
<h2>Which errors mean I need a different card?</h2>
${table('Fanvue payment errors that need another card', 'Errors that need another payment method', ['The error says', 'What to do'], [
    ['Restricted card, or transaction not permitted', 'The card is limited to certain kinds of merchant. Use a standard Visa or Mastercard'],
    ['Unsupported card type', 'Discover and Cash App cards aren’t accepted. Use Visa, Mastercard, Apple Pay or Google Pay'],
    ['Prepaid or gift card declined', 'The name must match the issuer’s record exactly. A standard card is more reliable'],
  ])}
<p>All three tables follow Fanvue’s list of rejection reasons${fanvue.declined}.</p>
<h2>What does Fanvue accept?</h2>
<p>Visa and Mastercard credit and debit cards, Apple Pay, Google Pay, PIX in Brazil and its own wallet credits. PayPal works for tips, paid posts and messages and wallet top-ups, but not for subscriptions. Discover, Zelle, Cash App, bank transfers, direct debit and store gift cards aren’t accepted${fanvue.methods}. What a wallet top-up means for your money is in <a href="${G.wallet}">what wallet credit is worth</a>.</p>
<h2>The payment failed, but my bank shows a pending charge. Why?</h2>
<p>It is usually an authorisation hold, not a completed payment. No money has left your account, and your bank releases the amount within a few days if the payment doesn’t complete${fanvue.declined}. If a charge stays or you don’t recognise it, see <a href="${G.shift}">how to check a Fanvue charge on your statement</a>.</p>
<h2>What should I not do?</h2>
<ul>
<li>Don’t retry again and again. Repeated failures trigger the 10-minute block.</li>
<li>Don’t send the money another way because a creator suggests it. Read <a href="${G.offPlatform}">what paying outside the platform risks</a>.</li>
<li>Don’t send your full card number to anyone, including support.</li>
</ul>
<p>If you believe your account is blocked, not your card, contact Fanvue’s support with your account email or handle and the error on screen${fanvue.declined}.</p>
<p>Next step: if the payment went through and the post still won’t open, go to <a href="${G.locked}">paid, but the content is locked</a>. Or see ${overview}.</p>
${footer}`,
  },
  {
    slug: 'fansly-fanvue-refund-rules',
    title: 'Fansly and Fanvue Refund Rules',
    description: 'Both platforms treat payments as final and review a short list of exceptions case by case. The cases in one table, and what a chargeback does on Fanvue.',
    excerpt: 'Which cases each platform reviews, which it never refunds, how to ask, and what a bank dispute does to a Fanvue account.',
    ...meta,
    body: `
<p>Both platforms treat payments as final and review a short list of exceptions case by case. Ask the platform first, in writing. If someone used your card without your permission, call your bank at once.</p>
<h2>Will my case be refunded?</h2>
${table('Refund rules by case', 'What each platform says about your case', ['Your case', 'Fansly', 'Fanvue'], [
    ['Charged twice for the same thing', 'Not named. Requests are reviewed case by case', 'Reviewed'],
    ['A technical problem kept the content closed', 'Not named. Requests are reviewed case by case', 'Reviewed'],
    ['Content clearly not as described', 'Message the creator, then Support', 'Reviewed'],
    ['Paid custom request not delivered', 'Creator has 14 days, then Support', 'Reviewed'],
    ['Forgot to cancel, or a trial turned paid', 'Subscriptions: generally no, if the content was accessible', 'No'],
    ['Tip', 'No, unless the creator asks Support to refund it', 'No'],
    ['Paid post or message you opened', 'No', 'No'],
    ['Wallet top-up or unused credit', 'No', 'No'],
    ['The creator didn’t reply', 'The help page doesn’t say', 'No'],
    ['The creator is AI, and the label was showing', 'The help page doesn’t say', 'No'],
    ['You refused or failed the age check', 'No', 'The help page doesn’t say'],
    ['A deal made outside the platform', 'No', 'The help page doesn’t say'],
  ])}
<p>Sources: Fansly on refunds${fansly.refund}, disputes${fansly.dispute}, purchased content${fansly.purchased} and tips${fansly.tips}; Fanvue on refunds${fanvue.refund}, credits${fanvue.methods}, removed content${fanvue.removed}, messages${fanvue.noReply} and AI labels${fanvue.ai}. “Reviewed” is no promise: both platforms decide at their own discretion. If you could never open content before it was removed, Fanvue wants to hear from you within 90 days of the payment.</p>
<h2>How do I ask for a refund?</h2>
<p><strong>Fansly.</strong> Email Support with the transaction ID from your transaction history, the date and amount, a description of the problem and any evidence${fansly.dispute}. A subscription refund may be considered if a creator fails to deliver promised content and blocks you. An approved refund is credited to your Fansly balance${fansly.refund}. See <a href="${G.wallet}">what that balance is worth</a>.</p>
<p><strong>Fanvue.</strong> Use live chat or email and put everything in the first message: the date and amount, the creator’s username, what was agreed and what went wrong, and screenshots or a screen recording. Fanvue says it replies within 5 business days${fanvue.refund}.</p>
<h2>What happens if I dispute the payment with my bank instead?</h2>
<p>On Fanvue, your account is banned. Its terms don’t permit chargebacks. After a ban you lose access to your subscriptions and purchases and can’t open a new account. You can appeal within 14 days of the notice${fanvue.chargeback}. Fansly’s page on purchases says that refunds or disputes may be limited if its terms are violated${fansly.purchased}. It doesn’t say what a bank dispute does to your account.</p>
<p>That is a rule about your account. What your card issuer can do is a separate question: see <a href="${G.refund}">when your card issuer can reverse a charge</a>. Before you choose, weigh what the account is worth to you against the amount in dispute.</p>
<h2>What if my card was used without my permission?</h2>
<p>Call your bank on the number printed on the card and have the card blocked. Fanvue itself says you can contact your bank to block the card, and asks you to contact its support as well${fanvue.unknownCharge}. Don’t wait for a reply from the platform. The deadlines for reporting to your bank are in the <a href="${G.refund}">guide to card disputes</a>.</p>
<h2>Does it matter where I live?</h2>
<p>For subscription contracts entered into on or after 1 January 2027, the UK rules give 14-day periods in which you can cancel${law.guidance}. Read <a href="${G.uk}">the UK subscription rules from 2027</a>.</p>
<h2>How do I avoid the next case?</h2>
<p>Neither platform promises a refund for a renewal you forgot. <a href="${G.cancel}">Turn renewal off</a> the day you subscribe if you only want one month. If the content never opened, run <a href="${G.locked}">the checks for locked content</a> before you write.</p>
<p>Next step: ${overview}.</p>
${footer}`,
  },
  {
    slug: 'paid-but-content-locked-or-gone',
    title: 'Paid, but the Content Is Locked',
    description: 'Check that the payment completed, that you are in the account that paid and that no filter or age check is in the way. Then: when money is due back.',
    excerpt: 'Seven checks before you pay a second time, and the cases in which a platform reviews a refund.',
    ...meta,
    body: `
<p>Check whether the payment completed, whether you are signed in to the account that paid, and whether a content filter or an age check is in the way. Do that before you pay again: paying twice for the same post is the mistake to avoid.</p>
<h2>What do I check, and in which order?</h2>
<ol>
<li><strong>The account.</strong> Sign in to the account you paid from and find the payment in its transaction history${fanvue.cantSee}.</li>
<li><strong>The payment.</strong> If it failed or is still pending, nothing unlocks. See <a href="${G.declined}">why a card is declined on Fanvue</a>.</li>
<li><strong>Filter and age check.</strong> On Fanvue, adult content needs the NSFW setting switched on, and in some countries an age check first${fanvue.cantSee}. See <a href="${G.ageCheck}">why fan sites ask for a selfie</a>.</li>
<li><strong>The browser.</strong> Log out and back in, clear the cache or try another browser or the app, and turn off a VPN and ad-blockers${fanvue.cantSee}.</li>
<li><strong>Your collection.</strong> Bought content is saved in My Collection on Fanvue${fanvue.cantSee} and in the Media Collection on Fansly${fansly.purchased}.</li>
<li><strong>The tier and the lock.</strong> On Fansly, a post can need a specific subscription tier or a separate purchase. The lock icon shows what is required${fansly.cantSee}.</li>
<li><strong>Removal.</strong> The creator may have deleted the post, the creator’s account may be closed, or it may be under review and hidden for a while${fanvue.cantSee}.</li>
</ol>
<h2>I subscribed and the page is empty. Is something broken?</h2>
<p>Not necessarily. On Fansly, the message “This user has not posted anything yet” means the creator hasn’t uploaded any posts${fansly.cantSee}. A subscription also doesn’t open posts that carry their own price: see <a href="${G.ppv}">what PPV is</a>.</p>
<h2>I tipped for content and it never came. What now?</h2>
<p>On Fansly, creators have 14 days to fulfil a request for custom content. After that, message the creator, then contact Support with the transaction number, the amount and a screenshot of what was agreed${fansly.tips}. Content sent for a tip isn’t a purchase and may not stay available${fansly.purchased}.</p>
<h2>Is money due back?</h2>
${table('Locked or missing content: is a refund reviewed', 'What the platforms say', ['What happened', 'Refund?'], [
    ['Fanvue: you could never open it before it was removed', 'Reviewed if you ask within 90 days of the payment. Not guaranteed'],
    ['Fanvue: you viewed it, then it was removed', 'No'],
    ['Fanvue: the creator’s account was closed', 'No. The subscription is cancelled and no further payment is taken'],
    ['Fansly: bought content isn’t what was described', 'Message the creator, then email Support'],
    ['Fansly: a subscription’s promised content never came and the creator blocked you', 'May be considered, as credit to your Fansly balance'],
  ])}
<p>Sources: Fanvue on removed content${fanvue.removed}; Fansly on purchases${fansly.purchased} and refunds${fansly.refund}.</p>
<p>The 90 days count from the payment, not from the day you noticed. A payment on 3 March has to be reported by 1 June.</p>
<h2>What do I send to support?</h2>
<p>The date and amount, the creator’s username, the post or message you paid for, and a screen recording or screenshots of what you see${fanvue.cantSee}. Leave out your password and your full card number.</p>
<p>Next step: check your case against <a href="${G.refunds}">the refund rules of Fansly and Fanvue</a>, or see ${overview}.</p>
${footer}`,
  },
  {
    slug: 'shift-holdings-ltd-charge',
    title: 'Shift Holdings Ltd: What Is It?',
    description: 'SHIFT HOLDINGS LTD is a name under which Fanvue payments appear on a statement; the other is FANVUE. How to find out whether the charge was yours.',
    excerpt: 'The names a Fanvue payment carries on a statement, and four steps to find out whether it was you.',
    ...meta,
    body: `
<p>SHIFT HOLDINGS LTD is a name under which Fanvue payments appear on a bank or card statement. The other is FANVUE, and the line shows no creator’s name and nothing about what was bought${fanvue.statement}. A payment made through PayPal may show Segpay instead${fanvue.methods}.</p>
<h2>Which names can a Fanvue payment carry?</h2>
${table('Names of Fanvue payments on a statement', 'What the statement line means', ['On your statement', 'What it is'], [
    ['FANVUE', 'A Fanvue payment'],
    ['SHIFT HOLDINGS LTD', 'A Fanvue payment'],
    ['Segpay', 'Can be a Fanvue payment made with PayPal, which Fanvue’s partner SegPay processes'],
  ])}
<p>Sources: Fanvue on statements${fanvue.statement} and on PayPal payments, which its partner SegPay processes${fanvue.methods}. We could not confirm the statement wording for other platforms. Your card issuer can tell you which merchant is behind a line.</p>
<h2>Was it me?</h2>
<ol>
<li><strong>Look in your account.</strong> In Settings, open Payments &amp; Subscriptions, then Transaction History, and match the date and amount. Sign in with every email address you use or ever used${fanvue.unknownCharge}.</li>
<li><strong>Think of the usual reasons.</strong> A subscription renewed, a free trial ended, or a discount ran out and the regular price applied${fanvue.whyCharged}.</li>
<li><strong>Check who else could pay.</strong> Does anyone else have access to your card or your devices?</li>
<li><strong>Check whether it is pending.</strong> A pending charge is usually a temporary hold. Your bank releases it within a few days if the payment doesn’t go through${fanvue.whyCharged}.</li>
</ol>
<h2>It still wasn’t me. Who do I contact?</h2>
<p>Fanvue, by live chat or email, with your full name, the first 6 and last 4 digits of the card, the date and amount of each charge and, if you have an account, its email address. Never send the full card number${fanvue.unknownCharge}.</p>
<p>If your card was used without your permission, call your bank as well, on the number printed on the card, and have the card blocked. The reporting deadlines that protect you are in <a href="${G.refund}">when your card issuer has to reverse a charge</a>. Fanvue bans accounts for chargebacks${fanvue.chargeback}, which matters only if you have an account you want to keep: see <a href="${G.refunds}">the platforms’ refund rules</a>.</p>
<h2>It was a renewal. How do I stop the next one?</h2>
<p>Fanvue’s advice is to cancel by the day before the renewal date${fanvue.whyCharged}. Then check that the subscription shows as cancelled: <a href="${G.cancel}">how to cancel on Fanvue</a>.</p>
<h2>There are purchases in my account that I didn’t make. What then?</h2>
<p>Then someone else may be signed in. Change your password straight away and follow <a href="${G.hacked}">the first steps for a hacked fan account</a>.</p>
<h2>Who else can see this line?</h2>
<p>Anyone who sees the statement: a joint account holder, or whoever opens your banking app. The wording hides the creator, not the payment. Read <a href="${G.privacy}">what your bank and your inbox reveal</a>.</p>
<p>Next step: ${overview}.</p>
${footer}`,
  },
];
