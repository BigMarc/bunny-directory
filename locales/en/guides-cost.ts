// Magazine, cluster "What a free page can still cost" (overview: the free pages hub). Fan side only.
import type { Article } from '@directory/core/site/types.ts';
import { fansly, fanvue, footer, G, hub, law, meta, table } from './guide-kit.ts';

export const costGuides: Article[] = [
  {
    slug: 'ppv-paid-posts-messages-explained',
    title: 'What Is PPV on a Free Page? Paid Posts Explained',
    description: 'PPV is a post or message with its own price, paid once on top of any subscription. What you keep after cancelling, and what a month on a free page costs.',
    excerpt: 'A locked post or message has its own price, even on a page that costs nothing to follow. What you buy, and what you keep.',
    ...meta,
    body: `
<p>PPV, short for pay-per-view, is a single post or message with its own price. You pay once to open it, and that payment is separate from any subscription, so it can appear on a page that costs nothing to follow.</p>
<h2>What do I buy with a PPV post or message?</h2>
<p>Access to view it on the platform, not the file. Fanvue says a purchase gives you the right to access and view the content and transfers no ownership or copyright${fanvue.removed}. On Fansly, purchased media is saved in the Purchases collection of your account, and you see the total with taxes before you click Pay${fansly.purchased}.</p>
<p>A subscriber pays for PPV too. Fanvue states that PPV is a one-off payment that the subscription fee doesn’t include${fanvue.subs}. On Fansly, some posts need an extra purchase even with an active subscription${fansly.cantSee}.</p>
<h2>Do I keep it after I cancel, or if the creator deletes it?</h2>
<p>After you cancel, yes on Fanvue. Fansly says bought media stays viewable in your Media Collection at any time${fansly.media}. If the creator deletes the post or leaves, Fanvue says you lose it.</p>
${table('What happens to bought content', 'What happens to content you bought, by platform', ['What happens', 'Fansly', 'Fanvue'], [
    ['You cancel the subscription', 'The help page doesn’t name this case. It says bought media stays viewable in your Media Collection at any time', 'Stays in My Collection'],
    ['The creator deletes the post', 'The help page doesn’t say', 'You lose access'],
    ['The creator’s account closes', 'The help page doesn’t say', 'You lose all their content, bought posts and messages included'],
  ])}
<p>Sources: Fansly on purchased content${fansly.purchased}; Fanvue on cancelling${fanvue.cancel} and on removed content${fanvue.removed}. Fanvue adds that removal gives no right to a refund if you were able to view the content first.</p>
<h2>I tipped and got content in return. Is that a purchase?</h2>
<p>Not on Fansly. Content sent in exchange for a tip isn’t a purchase and may not stay available. Your transaction history shows which it was: “Media Purchase” or “Tip”${fansly.purchased}. A tip also can’t be cancelled once sent${fansly.tips}.</p>
<h2>What can a month on a free page add up to?</h2>
<p>Suppose you follow a page with a $0 subscription. During the month you open two locked posts at $5 each and one paid message at $8, and you tip $3. These prices are an example, not figures from any page.</p>
<p>$0 + $5 + $5 + $8 + $3 = <strong>$21</strong>, before tax. The free page cost nothing; the month cost $21. To see what tax and fees add to each of those payments, read <a href="${G.charge}">why the amount charged is higher than the price</a>.</p>
<p>If a creator also has a paid page that includes such posts, compare the two totals with the <a href="${hub.free}">cost table for free and paid pages</a>. A <a href="${G.deals}">discount or bundle</a> changes that sum again.</p>
<h2>What if the post isn’t what was described, or never opens?</h2>
<p>Ask the platform. Fanvue reviews a payment when content was clearly different from its description or a technical problem stopped you opening it. It doesn’t refund PPV and messages you have accessed${fanvue.refund}. The cases are listed in <a href="${G.refunds}">the refund rules of Fansly and Fanvue</a>. If you paid and the content stays locked, work through <a href="${G.locked}">the checks for locked or missing content</a> first.</p>
<p>Next step: before you open anything priced, decide your limit for the month, then use the <a href="${hub.free}">checklist for keeping a free page at zero</a>.</p>
${footer}`,
  },
  {
    slug: 'follow-vs-subscribe-fansly-fanvue',
    title: 'Following vs Subscribing to Creators: Fansly and Fanvue',
    description: 'Following is free and opens only what a creator shares with followers. Subscribing is a paid plan that renews. What each opens on Fansly and Fanvue.',
    excerpt: 'Following costs nothing and opens little. Subscribing costs a fee and renews. What each one opens on Fansly and Fanvue.',
    ...meta,
    body: `
<p>Following is free and shows you only what a creator shares with followers. Subscribing is a paid plan, usually monthly, that opens the subscriber posts and renews until you stop it.</p>
${table('Following compared with subscribing', 'Following and subscribing on Fansly and Fanvue', ['', 'Follow', 'Subscribe'], [
    ['Price', 'Free', 'The creator’s price, charged again at each renewal'],
    ['What opens', 'Posts and previews the creator shares with followers', 'Subscriber posts and media'],
    ['Locked posts and messages', 'On Fanvue: paid messages, and paid posts the creator shares with followers', 'Not included in the fee on Fanvue. On Fansly, some posts need an extra purchase'],
    ['Renewal', 'None', 'Automatic until you turn it off'],
    ['How to leave', 'Unfollow', 'Cancel, then check the status'],
  ])}
<p>Sources: Fansly on following${fansly.follow} and on locked posts${fansly.cantSee}; Fanvue on following${fanvue.follow} and on subscriptions${fanvue.subs}.</p>
<h2>What does following open?</h2>
<p>On Fansly, followers see the posts, previews and updates a creator chooses to share with them, and get notified when the creator goes live${fansly.follow}. On Fanvue, followers can view content made available to followers, read post captions, receive messages and buy paid content sent in messages. They can’t view subscriber-only content, and a creator can switch the follow option off${fanvue.follow}.</p>
<h2>Do I need a card to follow?</h2>
<p>Sometimes. On Fansly, some creators only allow followers who have a verified payment method. Adding one doesn’t mean you have to buy anything${fansly.follow}. For OnlyFans, see <a href="${hub.free}">whether a free page needs a card</a>.</p>
<h2>Can following cost money?</h2>
<p>Not by itself. A follow has no price and nothing to renew. You pay when you buy something: a locked post, a paid message or a tip. Read <a href="${G.ppv}">what PPV is and what you keep</a> before you open one.</p>
<h2>What does subscribing add, and when does it renew?</h2>
<p>On Fansly, subscribing is paid access to a creator’s exclusive content. It also makes you a follower, and it renews automatically unless you switch off auto-renew${fansly.follow}. Most Fansly subscriptions run a full month, calendar day to calendar day${fansly.length}.</p>
<p>On Fanvue, a subscription opens all subscriber-only posts and media, and messaging if the creator allows it. It is billed in 30-day cycles from the time of your first payment and renews unless you cancel${fanvue.subs}. The steps are in <a href="${G.cancel}">how to cancel on Fansly or Fanvue</a>.</p>
<h2>Will I be asked to prove my age?</h2>
<p>In some countries and US states, yes. Fansly usually asks at login or when you select adult content${fansly.ageGlobal}${fansly.ageUS}. Fanvue asks when you first try to view or search for adult content${fanvue.age}. See <a href="${G.ageCheck}">who asks for a selfie or ID, and who keeps it</a>.</p>
<h2>Which one do I need?</h2>
<p>If you want to spend nothing, follow, and leave anything with a price closed. If you want the subscriber posts, read the price, the renewal date and what stays locked before you pay.</p>
<p>Next step: use the <a href="${hub.free}">checklist for keeping a free page at zero</a>.</p>
${footer}`,
  },
  {
    slug: 'why-charge-is-higher-than-price',
    title: 'Why You Paid More Than the Price',
    description: 'Sales tax or VAT, a transaction fee and your bank’s currency conversion can each be added to a creator’s price. A worked example: $10.00 becomes $12.24.',
    excerpt: 'Tax, a transaction fee and currency conversion can each sit on top of a creator’s price. One example, added up.',
    ...meta,
    body: `
<p>The price on a creator’s page is often not the final amount. Sales tax or VAT, a transaction fee and your bank’s currency conversion can each be added. The platform’s payment screen shows its total before you confirm.</p>
<h2>Which amounts come on top of the price?</h2>
${table('Amounts added to a creator’s price', 'What can be added, who adds it and where you see it', ['Added amount', 'Who adds it', 'Where you see it'], [
    ['VAT, GST or sales tax', 'The platform, by where you are', 'Payment screen'],
    ['Transaction fee', 'Listed in Fanvue’s example. The help page doesn’t say who sets it', 'Fanvue’s example breakdown'],
    ['Currency conversion', 'Your bank or card issuer', 'Your statement'],
  ])}
<p>Sources: Fanvue on tax and its fee${fanvue.vat}; Fansly on currency${fansly.currency}.</p>
<h2>How much tax is added?</h2>
<p>It depends on where you are. Fanvue lists VAT at 20% in the UK, VAT at your country’s rate in the EU and EEA, GST of 10–15% in Australia and New Zealand, and sales tax in some US states. It works out the tax from your country at checkout and other details such as your card and IP address. A creator’s own tax status never changes what you pay${fanvue.vat}.</p>
<p>That matches UK tax rules: a digital service sold to a private consumer is taxed where the consumer is, and when the sale runs through a platform, the platform is as a rule the one that accounts for the VAT${law.vat}. On Fansly, the order screen shows the total price including taxes before you pay${fansly.purchased}.</p>
<h2>What does $10.00 become? A worked example</h2>
<p>Fanvue’s example for a UK fan uses a creator’s price of $10.00, a transaction fee of $0.20 and VAT of $2.04${fanvue.vat}. The help page doesn’t state what the 20% is taken from. The figures fit price plus fee: ($10.00 + $0.20) × 0.20 = $2.04.</p>
<p>$10.00 + $0.20 + $2.04 = <strong>$12.24</strong>. That is 22.4% more than the price on the page. The example on Fanvue’s page prints a total of $12.04, although its three lines add up to $12.24, so go by the total on your own payment screen. The help page doesn’t say how the fee is set.</p>
<h2>Why does my statement show yet another amount?</h2>
<p>Because your bank converted the payment. Fansly charges everything in US dollars, and your bank may apply its own exchange rate and fees${fansly.currency}. Fanvue charges fans in the US, the UK, the eurozone and Brazil in their local currency and everyone else in US dollars. Your bank may add a currency exchange fee, so the statement can differ slightly from the price shown${fanvue.subs}.</p>
<p>Suppose your card charges 3% for foreign-currency payments. That figure is an assumption for this example; your card’s terms have the real one. On $12.24 it adds $0.37, which makes $12.61 before the exchange rate itself. Your bank applies this part, so your bank is the one to ask${fansly.currency}.</p>
<h2>What if the amount still doesn’t match?</h2>
<ol>
<li>Compare it with the payment history in your account, line by line.</li>
<li>Check whether it is a renewal at the regular price after <a href="${G.deals}">a discount that ended</a>.</li>
<li>On Fanvue, a charge marked “pending” is usually a temporary hold from your bank, not a completed payment${fanvue.whyCharged}. See <a href="${G.shift}">how to check a charge you don’t recognise</a>.</li>
</ol>
<p>Thinking of paying from a wallet instead? Read <a href="${G.wallet}">what wallet credit is worth</a> first.</p>
<p>Next step: add tax to your own numbers in the <a href="${hub.free}">cost comparison of free and paid pages</a>.</p>
${footer}`,
  },
  {
    slug: 'discounts-bundles-renewal-price',
    title: 'Discounts and Bundles From Creators: What They Cost',
    description: 'A discount lowers the price for a limited time, then the regular price applies. A bundle is paid upfront and only saves money if you stay. How to work out both.',
    excerpt: 'The first month is cheap, then the regular price applies. A bundle only pays off if you stay. The sums for both.',
    ...meta,
    body: `
<p>A discount lowers the price for a limited time, and the subscription then renews at the regular price unless you cancel. A bundle is several months paid in one go, so it only saves money if you would have stayed that long anyway.</p>
<h2>What do I pay when the discount ends?</h2>
<p>The regular price, automatically. On Fansly, a promotion reduces the first month and the subscription then renews at the regular rate${fansly.deals}. If you used a promotional code, your Subscriptions page shows both the discounted price and the renewal price${fansly.manage}. On Fanvue, the pop-up shows the offer and the price after it before you join, for example “€4.01 for your first month, then €13.38 every month”${fanvue.whyCharged}.</p>
<h2>What does a discounted first month cost over a year?</h2>
<p>Take the prices from Fanvue’s example. Fanvue bills in 30-day cycles${fanvue.subs}, so payments fall on day 1, day 31, day 61 and so on. Within 365 days that is 13 payments, not 12: the first at €4.01 and twelve at €13.38.</p>
<p>€4.01 + 12 × €13.38 = <strong>€164.57</strong>. The discount saved €9.37 once. On a calendar-month plan, as most Fansly subscriptions are${fansly.length}, the same prices would come to €4.01 + 11 × €13.38 = €151.19 in a year.</p>
<h2>When is a bundle cheaper than paying monthly?</h2>
<p>Multiply the months in the bundle by what is left after the discount. The result is what the bundle costs, counted in monthly prices. It is cheaper only if you would have stayed longer than that.</p>
${table('When a bundle pays off', 'Example discounts. The creator sets the real one.', ['Bundle', 'Discount', 'Costs', 'Cheaper from'], [
    ['3 months', '10%', '2.7 months', 'Month 3'],
    ['6 months', '20%', '4.8 months', 'Month 5'],
    ['12 months', '40%', '7.2 months', 'Month 8'],
  ])}
<p>In money: at $10 a month, 12 months at 40% off cost 12 × $10 × 0.6 = $72 upfront. If you would have left after five months, paying monthly would have cost $50, so the bundle cost you $22 more. If you stay all twelve, it saves $48.</p>
<p>Fanvue creators can offer bundles of 3, 6 or 12 months${fanvue.subs}. On Fansly, look for “Additional Plans” on the profile. The size of the discount is up to each creator${fansly.deals}.</p>
<h2>If I leave early, do I get the rest back?</h2>
<p>Don’t count on it. Fansly treats subscriptions as generally non-refundable if the content was accessible${fansly.refund}, and Fanvue doesn’t refund purchases you no longer want${fanvue.refund}. Under the UK rules for subscription contracts entered into on or after 1 January 2027, a new 14-day period in which you can cancel starts after a free or discounted period ends and after a renewal onto 12 months or more${law.guidance}. See <a href="${G.uk}">the UK subscription rules from 2027</a>.</p>
<h2>Can I switch to another tier halfway?</h2>
<p>On Fansly you can, but it costs the days you have left. The new tier starts at once at its full price. The remaining days of the old one don’t carry over and aren’t refunded${fansly.tiers}. Wait until the end of the billing period if you want to use what you paid for.</p>
<h2>Does a discounted plan or bundle renew?</h2>
<p>Assume it does. Fansly says all subscriptions renew until cancelled and shows the duration at checkout${fansly.length}. Read the renewal line before you pay, then set the date in your calendar. Here is <a href="${G.cancel}">how to turn renewal off on Fansly or Fanvue</a>.</p>
<h2>Is a discount the same as a free trial?</h2>
<p>No. If money is due today, it is a paid offer. Use the <a href="${hub.trials}#check-offer">checklist for trials and discounts</a> before you accept either. Check the total on the payment screen before you confirm: see <a href="${G.charge}">why the charge is higher than the price</a>.</p>
<p>Next step: back to <a href="${hub.free}">what a free page can still cost</a>, or check <a href="${hub.trials}">when a free trial ends</a>.</p>
${footer}`,
  },
];
