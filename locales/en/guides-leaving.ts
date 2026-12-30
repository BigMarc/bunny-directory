// Magazine, cluster "After the trial: leaving" (overview: the free trials hub). Fan side only.
import type { Article } from '@directory/core/site/types.ts';
import { fansly, fanvue, footer, G, hub, law, meta, table } from './guide-kit.ts';

export const leavingGuides: Article[] = [
  {
    slug: 'cancel-fansly-fanvue-subscription',
    title: 'Cancel a Fansly or Fanvue Subscription or Free Trial',
    description: 'Fansly: Subscriptions, cogwheel, “Don’t Renew Subscription”. Fanvue: Manage My Subscriptions, Unsubscribe. Access runs to the end of the paid period.',
    excerpt: 'Where the switch is on each platform, which word proves it worked, and the last day that is safe.',
    ...meta,
    body: `
<p>On Fansly, open your Subscriptions page, click the cogwheel next to the creator and choose “Don’t Renew Subscription”. On Fanvue, go to Settings, Payments &amp; Subscriptions, Manage My Subscriptions, choose Unsubscribe and confirm. On both, you keep access until the paid period ends.</p>
${table('Cancelling on Fansly and Fanvue', 'The steps side by side', ['', 'Fansly', 'Fanvue'], [
    ['Where', 'Subscriptions page', 'Settings → Payments &amp; Subscriptions → Manage My Subscriptions'],
    ['What to click', 'Cogwheel, then “Don’t Renew Subscription”', 'Unsubscribe, then confirm'],
    ['Proof it worked', '“Sub Expire Date” where “Sub Renew Date” stood', 'The subscription shows as cancelled'],
    ['Access ends', 'End of the current billing period', 'End of the paid period'],
    ['Undo', '“Enable Auto Renew” before the period ends', 'Resubscribe; a new period starts the day you pay'],
  ])}
<p>Sources: Fansly${fansly.manage}; Fanvue${fanvue.cancel}.</p>
<h2>How do I know the cancellation worked?</h2>
<p>Look at the status, not at the button you clicked. On Fansly, the subscription must show a “Sub Expire Date”. If it still says “Sub Renew Date”, renewal is on${fansly.manage}. On Fanvue it should show as cancelled in Manage My Subscriptions. If it still shows as active, try again${fanvue.cancel}. Take a screenshot with the date and keep it to yourself.</p>
<h2>What is the last day I can cancel?</h2>
<p>On Fanvue, the advice is the day before the renewal date. Once a renewal payment has started processing it can’t be stopped, and you get access for the new period instead${fanvue.whyCharged}. If your renewal date is 12 May, cancel on 11 May at the latest.</p>
<p>The Fansly help pages we read name no cut-off time. Don’t leave it to the renewal day. Cancelling early doesn’t cut your access on either platform: it continues to the end of the period you paid for${fansly.autoRenew}${fanvue.cancel}.</p>
<h2>How do I cancel a free trial?</h2>
<p>On Fanvue, the same way, before the trial ends. A trial you don’t cancel turns into a paid subscription at the creator’s standard price on the day it ends${fanvue.whyCharged}. The end date is in Manage My Subscriptions, and Fanvue emails you 24 hours before${fanvue.cancel}. The Fansly help pages we read have no separate steps for a trial, so use the same switch there and check the status. Don’t rely on that email alone: use the <a href="${hub.trials}#check-offer">trial checklist</a> and set your own reminder.</p>
<h2>Does unfollowing, removing my card or deleting the app cancel it?</h2>
<p>Neither platform’s help pages list any of these as a way to cancel. Use the steps above and check the status. Stopping a payment at your bank doesn’t end the agreement either. The US consumer finance regulator notes that cancelling an automatic payment does not cancel what you owe the company${law.cfpb}.</p>
<p>Deleting the whole account does stop renewals${fansly.del}${fanvue.del}, but you lose more than the subscription: see <a href="${G.del}">what deleting a Fansly or Fanvue account removes</a>.</p>
<h2>I cancelled and was still charged. What now?</h2>
<p>Check the date first: a cancellation on the renewal day can be too late. If you are sure you were in time, write to the platform. Fanvue asks for the date and amount, the creator’s username and a screenshot of the subscription${fanvue.whyCharged}. Fansly asks for the transaction ID, the date and amount and a description${fansly.dispute}. What each platform refunds is in <a href="${G.refunds}">the refund rules of Fansly and Fanvue</a>.</p>
<h2>Does the law say cancelling has to be easy?</h2>
<p>In the US, a seller that bills you online until you cancel must disclose the terms clearly before taking your billing details, get your express consent and provide a simple way to stop recurring charges${law.usc8403}. In the UK, subscription contracts entered into on or after 1 January 2027 come with renewal reminders and, if you joined online, an online way out${law.guidance}. Read <a href="${G.uk}">the UK subscription rules from 2027</a>.</p>
<p>Next step: if a discount or bundle is still running, check <a href="${G.deals}">what leaving early costs</a>. All questions about trials are on <a href="${hub.trials}">when a free trial ends</a>.</p>
${footer}`,
  },
  {
    slug: 'uk-subscription-rules-2027',
    title: 'UK Subscription Rules From 2027',
    description: 'UK subscription contracts made from 1 January 2027 get renewal reminders, an online exit if you joined online, and 14-day cooling-off periods.',
    excerpt: 'Reminders before renewals, an online way out and two kinds of 14-day period, for contracts made from 1 January 2027.',
    ...meta,
    body: `
<p>If you take out a subscription in the UK on or after 1 January 2027, the trader must remind you before certain renewal payments, let you end the contract online if you joined online, and give you 14 days to cancel after you join. A subscription you started before that date isn’t covered${law.guidance}.</p>
<h2>Do the rules cover my subscription?</h2>
${table('UK subscription rules by sign-up date', 'Which rules apply, by the day you subscribed', ['You subscribed', 'New rules', 'What you can rely on'], [
    ['Before 1 January 2027', 'No', 'The terms you agreed to and the earlier consumer contract rules'],
    ['On or after 1 January 2027', 'Yes', 'Reminders, an online way out, cooling-off periods'],
  ])}
<p>The rules are not retrospective: they apply only to contracts entered into on or after that date. Traders based outside the UK who sell to UK consumers have to comply${law.guidance}.</p>
<p>A subscription contract is one with an automatically recurring or continuing supply that you keep paying for until you end it, or one that starts free or at a reduced rate and then charges more${law.dmcc('254')}. As we read that definition, a single locked post or a tip, paid once, isn’t a subscription contract.</p>
<p>We can’t confirm how each platform applies these rules, or whether the platform or the creator counts as the trader in your contract. The Fansly and Fanvue help pages cited in our guides didn’t mention the rules when we read them on 30 December 2026.</p>
<h2>When must I get a reminder?</h2>
<p>Before certain renewal payments, in writing, for example by email${law.guidance}:</p>
<ul>
<li>roughly every six months on a subscription that renews more often than once a year, such as a monthly one;</li>
<li>where the contract starts free or at a discount, usually before the first renewal payment you become liable for${law.dmcc('258')};</li>
<li>before a renewal onto 12 months or more, with an extra, earlier reminder.</li>
</ul>
<h2>How can I end the contract?</h2>
<p>In a way that is straightforward, without steps that aren’t reasonably necessary. If you signed up online, you must be able to end it online, with the instructions displayed where you are likely to find them. You can also end it by making a clear statement to the trader${law.dmcc('260')}.</p>
<h2>What are the two 14-day periods?</h2>
<p>For a contract without goods, such as a fan subscription, the <strong>initial cooling-off period</strong> starts the day you enter the contract and ends after 14 days counted from the following day. A <strong>renewal cooling-off period</strong> starts on the day you become liable for the first renewal payment after a free or discounted period, or for a renewal payment that commits you for 12 months or more. It also ends after 14 days counted from the following day${law.dmcc('265')}. An ordinary monthly renewal has none.</p>
<p>In either period you cancel by telling the trader clearly that you are cancelling, and no penalty or charge may be imposed for it${law.dmcc('264')}. If it is ever disputed, you have to prove that you cancelled in time, so keep a dated copy${law.guidance}.</p>
<h2>Can I lose the first 14 days on a content subscription?</h2>
<p>Yes. For a contract that supplies digital content only, the right to cancel in the initial period is lost when the supply begins, if three things happened first: you gave express consent to the supply starting, you acknowledged that the right would be lost, and the trader confirmed both in writing on a durable medium${law.si('7')}. Consent can’t be taken from silence, a pre-ticked box or your acceptance of general terms${law.guidance}.</p>
<p>So read any box you are asked to tick at checkout. If content was opened to you without those steps and you cancel within the 14 days, you don’t have to pay for what was supplied${law.guidance}.</p>
<h2>What do I get back if I cancel in a renewal period?</h2>
<p>The payment for that period, less a share for the digital content already supplied. The trader may keep that share only if it gave you the cooling-off notice for the period${law.si('20')}. The share can be worked out by time or by unit, and a trader may also refund in full. The government’s example: an annual plan for £365 renews, the consumer cancels on day 4 and owes £4${law.guidance}.</p>
<p>The same sum for a monthly plan: a free trial ends and the first payment of £12 covers 30 days. You cancel on day 6. If the trader gave the notice, by time you owe 6 ÷ 30 × £12 = £2.40, and £9.60 comes back. The refund must be made without undue delay, within 14 days from the day after you cancelled, by the same means of payment unless you expressly agree otherwise${law.si('21')}.</p>
<h2>What about one-off purchases?</h2>
<p>For a single purchase of digital content, the older rule stays${law.guidance}: the 14-day right to cancel ends once the download or stream starts with your express consent and your acknowledgement that the right is lost${law.ccr37}. Fanvue points to UK and EU consumer law for its no-refund policy${fanvue.refund}. See <a href="${G.refunds}">what Fansly and Fanvue refund</a>, and <a href="${G.refund}">when your card issuer has to look at a charge</a>.</p>
<p>Next step: <a href="${G.cancel}">cancel a Fansly or Fanvue subscription</a> and keep the confirmation, or go back to <a href="${hub.trials}">the questions to ask about any trial</a>.</p>
${footer}`,
  },
  {
    slug: 'delete-fansly-fanvue-account',
    title: 'Delete a Fansly or Fanvue Account',
    description: 'Deleting stops subscription renewals on both platforms, but nothing already paid is refunded. What to do first, the steps, and what is gone afterwards.',
    excerpt: 'Payments stop, refunds don’t follow, and on Fanvue it can’t be undone. The order of steps, and what is gone.',
    ...meta,
    body: `
<p>Deleting your account stops your subscriptions from renewing on both platforms, but nothing you already paid is refunded. On Fanvue, deletion is permanent and ends your access at once${fanvue.del}. On Fansly, subscriptions don’t renew while the account is deactivated${fansly.del}.</p>
<h2>What should I do before I delete?</h2>
<ol>
<li><strong>Cancel each subscription yourself</strong> and check the status, so that you have proof: <a href="${G.cancel}">how to cancel on Fansly or Fanvue</a>.</li>
<li><strong>Look at your wallet.</strong> On Fanvue, unused credits aren’t refunded when an account is closed${fanvue.methods}, and Fansly calls wallet top-ups final and non-refundable${fansly.refund}. See <a href="${G.wallet}">what happens to wallet credit</a>.</li>
<li><strong>Settle open problems first.</strong> Note the date, amount and transaction number of any payment you want reviewed while you can still sign in. Fanvue asks you to contact support before deleting if there is an issue you want resolved${fanvue.del}. The cases are in <a href="${G.refunds}">the refund rules</a>.</li>
<li><strong>Check that you can receive the code.</strong> Fansly asks for a 2FA code to finish. If you lost access to the email address on file, Support can update it${fansly.del}.</li>
</ol>
<h2>How do I delete the account?</h2>
<p><strong>Fansly.</strong> At the bottom of the Account settings page, click “Delete Account”, then “Yes, Delete Permanently”, and enter the 2FA code. Only you can do this; Support can’t deactivate an account for you${fansly.del}.</p>
<p><strong>Fanvue.</strong> Sign in to your fan account, go to Settings, then Account, click “Delete my account” and confirm. If that fails, contact Fanvue Support with your handle, the email address on the account, a short description and screenshots${fanvue.del}.</p>
<h2>What is gone afterwards?</h2>
${table('What deleting an account removes', 'After deletion, by platform', ['', 'Fansly', 'Fanvue'], [
    ['Future renewals', 'Don’t renew while the account is deactivated', 'All active subscriptions are cancelled at once'],
    ['Access to subscribed content', 'The help page doesn’t say', 'Lost immediately'],
    ['Money already paid', 'Not refunded or reversed', 'Not refunded'],
    ['Wallet balance', 'Top-ups are final and non-refundable', 'Credits can’t be cashed out or refunded'],
    ['Your personal data', 'The help page doesn’t say', '30 days to ask for a copy'],
    ['Undo', 'The help page doesn’t say', 'Not possible'],
  ])}
<p>Sources: Fansly on deleting${fansly.del} and on wallet top-ups${fansly.refund}; Fanvue on deleting${fanvue.del} and on credits${fanvue.methods}. After Fanvue’s 30 days, your data may be permanently deleted.</p>
<h2>Does deleting remove the payments from my bank statement?</h2>
<p>No. A statement is your bank’s record, and past payments stay on it. Emails the platform already sent stay in your inbox too. Read <a href="${G.privacy}">what a statement and your inbox can reveal</a>.</p>
<h2>I only want the payments to stop. Do I have to delete?</h2>
<p>No. Cancelling each subscription stops the renewals. On Fanvue, bought posts then stay in My Collection unless the creator deletes them or the creator’s account is closed${fanvue.cancel}, while deleting your account ends your access.</p>
<p>Next step: <a href="${G.cancel}">cancel first</a>, then decide. More on leaving a trial or subscription is on <a href="${hub.trials}">when a free trial ends</a>.</p>
${footer}`,
  },
];
