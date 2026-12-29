// The two articles that stay (PLAN.md): authored English, every statement about a platform with its source.
import type { Article } from '@directory/core/site/types.ts';
import { slugs } from './slugs.ts';
import { fanslyHelp, fanvueHelp, h, onlyfansHelp, src } from './sources.ts';

const AUTHOR = process.env.AUTHOR_NAME?.trim() || 'Editorial team, Free OnlyFans Creators';
const PUBLISHED = '2026-09-10';
const MODIFIED = '2026-12-29';
const terms = src('OnlyFans terms', 'https://onlyfans.com/terms');
const privacy = src('OnlyFans privacy policy', 'https://onlyfans.com/privacy');

export const articles: Article[] = [
  {
    slug: 'onlyfans-search-not-working',
    title: 'OnlyFans Search Not Working? Here Is Why',
    description: 'OnlyFans search needs the exact username, and the search icon only appears after you follow someone. What to try, step by step.',
    excerpt: 'You need the exact username, and the search icon is hidden until you follow someone and interact with them. Here is what to try, in the right order.',
    published: PUBLISHED,
    modified: MODIFIED,
    author: AUTHOR,
    body: `
<p>In most cases, the search is not broken. To find a creator on OnlyFans, you need to know their username, and the search icon only appears after you subscribe to an account and interact with that creator${onlyfansHelp('258/263/264')}. A new account therefore has no search at all.</p>
<h2>What the search can do</h2>
<p>OnlyFans says that you need the username to find someone’s profile${onlyfansHelp('258/263/264')}. The username is the part after the @ and after the slash in the web address. The name in bold on the profile can be something else. So “Anna” is not a good search if the username is “anna.official.page”.</p>
<p>The help page describes no way to search by city, by look or by price. If you came to look for “someone near me” or “free pages only”, the search on the platform is the wrong tool.</p>
<h2>What to try, in this order</h2>
<ol>
<li><strong>Get the exact username.</strong> Look at the creator’s profiles on other networks. Most creators link to their page there. Copy the name instead of typing it, because a dot or an underscore makes a difference.</li>
<li><strong>Open the address directly.</strong> Type the address of the platform, a slash and then the username. This works without the search icon.</li>
<li><strong>Log in.</strong> You need an account with a confirmed email address to subscribe${onlyfansHelp('258/263/265')}, and some pages may show less while you are logged out.</li>
<li><strong>Look for the search icon again</strong> after you have followed one creator and interacted with them, for example with a like.</li>
<li><strong>Try another browser</strong> or a private window. If it works there, delete the site data in your normal browser and log in again.</li>
</ol>
<h2>What the result tells you</h2>
<div class="table-wrap" tabindex="0" role="region" aria-label="What a search result can mean"><table>
<caption>What you see and what to do next</caption>
<thead><tr><th scope="col">What you see</th><th scope="col">Likely reason</th><th scope="col">What to do</th></tr></thead>
<tbody>
<tr><th scope="row">No search icon</th><td>You have not followed and interacted with anyone yet</td><td>Open the address with the username directly</td></tr>
<tr><th scope="row">No result, but the address works</th><td>The name you typed is not the username</td><td>Save the address and use it from now on</td></tr>
<tr><th scope="row">The address does not work</th><td>A typo, a new username or a closed page</td><td>Check the creator’s other profiles for a new link</td></tr>
<tr><th scope="row">Several similar names</th><td>Copycats or a coincidence</td><td>Compare the username with the creator’s other profiles, letter by letter</td></tr>
<tr><th scope="row">An empty page or endless loading</th><td>A problem in the browser or on the platform</td><td>Try another browser, then try again later</td></tr>
</tbody></table></div>
<p>The reasons in this table are our best explanation, not a statement from the platform. If the address does not work and the creator’s other profiles say nothing, you cannot find out more from the outside.</p>
<h2>Is there an app with a better search?</h2>
<p>No. OnlyFans says that it does not have an app. You can add the website to the home screen of your phone${onlyfansHelp('179/180/182')}. If you find an app that promises a search for OnlyFans, it is from somebody else, so do not enter your login there. The <a href="${h('safety-for-fans')}">safety guide</a> explains what such apps are after.</p>
<h2>Be careful with “OnlyFans finder” sites</h2>
<p>There are many sites that promise to find any account. Some only list links. Others want a login, a payment or a download first. A list of links needs none of that. Close the page if it asks you to log in with your OnlyFans details, if it wants a card number before it shows a result, or if it offers a creator’s paid posts for nothing.</p>
<h2>What if you do not have a name yet?</h2>
<p>Then you are looking for a list, not for a search. On this site, the <a href="${h(slugs.free)}">free pages</a> list shows creators without a monthly price, and the <a href="${h(slugs.trials)}">free trials</a> page explains how a trial works and who has one. Both contain only creators who agreed to be listed, so they are much shorter than the platform itself. The <a href="${h('')}">home page</a> links to cities and categories when there are enough entries.</p>
<h2>How it works on Fansly</h2>
<p>Fansly is a different platform with its own search bar, and its help center has an article for the case that a user does not show up${fanslyHelp('12328908-unable-to-find-a-user-in-the-search-bar')}. The first step is the same everywhere: use the exact username and compare it with the creator’s other profiles.</p>
<h2>For creators: how to be found</h2>
<ul>
<li>Use the same username on every network, so that people can guess it.</li>
<li>Put the full address of your page into your bio, not only your name.</li>
<li>Tell your followers when you change your username, because an old link may no longer lead to you.</li>
</ul>
<p>You can also ask for a <a href="${h('creators')}">free listing</a> in this directory.</p>
<h2>In short</h2>
<p>Use the exact username, or open the address directly. Do not wait for the search icon, and do not use an app that carries the name. If you only want to look around for free, start with a <a href="${h(slugs.free)}">free page</a>.</p>`,
  },
  {
    slug: 'is-onlyfans-anonymous-billing-privacy',
    title: 'Is OnlyFans Anonymous? What Others Can See',
    description: 'No, OnlyFans is not anonymous. It stores your email, billing address and part of your card number. What it keeps and how to share less.',
    excerpt: 'Not fully. The platform knows who you are, and your bank sees a payment. Here is what OnlyFans says it stores, and how you can share less.',
    published: PUBLISHED,
    modified: MODIFIED,
    author: AUTHOR,
    body: `
<p>No. OnlyFans is not anonymous. The platform stores your email address, your billing address and details of your card${privacy}, and your bank sees that you paid. You can still decide a lot yourself, above all which name, picture and email address you use.</p>
<h2>What OnlyFans knows about you</h2>
<p>The privacy policy lists what the platform processes about fans${privacy}. The most important points are:</p>
<ul>
<li>your email address, your phone number, your profile name and your password;</li>
<li>the pictures you upload for your profile;</li>
<li>your subscriptions, comments, messages and video calls;</li>
<li>your questions to the support team;</li>
<li>your billing address and the money in your wallet.</li>
</ul>
<p>So the platform can link your account to a person, even if your profile name says nothing about you.</p>
<h2>What OnlyFans knows about your card</h2>
<p>Payments go through other companies. OnlyFans says that it does not receive the full card number or the security code. It gets a code that stands for the card, plus the expiry date, the type of card, and the first six and last four digits${privacy}.</p>
<h2>Can you be asked for an ID as a fan?</h2>
<p>Yes, depending on where you are. Fans may have to prove their age through another company, for example with an ID document and a selfie, or with an estimate based on their email address or face${privacy}. The terms also say that the platform can ask for more proof of age in some places${terms}. So it is wrong to say that only creators ever have to show an ID.</p>
<p>If you are asked for it, make sure that you are on the real site. A fake page can ask for the same documents. The <a href="${h('safety-for-fans')}">safety guide</a> shows how to check an address.</p>
<h2>What does your bank see?</h2>
<p>A card payment is on your statement, with the amount and a name for the seller. We have not confirmed the exact text that OnlyFans uses today, so we do not repeat what other sites claim. If this matters to you, ask the support of the platform before you pay. Assume that someone who reads your statement can find out what it was.</p>
<p>The amount can also differ from the price you saw. OnlyFans charges in US dollars, and your bank may add a currency fee${onlyfansHelp('258/272/275')}.</p>
<h2>What does a creator see?</h2>
<p>We have not found a page that lists it completely, so we do not give you a full list. Plan with what is certain: a creator can read your messages and comments, and can see the name and the picture you chose for your profile. If you write your real name or your city in a chat, the creator knows it.</p>
<p>Fansly is clear on this point. It says that only the profile details you choose to share are visible to others, and that it never stores your payment details itself${fanslyHelp('10544579-is-my-account-information-secure')}.</p>
<h2>Who else can get your data?</h2>
<p>OnlyFans says that it shares data with companies in its own group and with authorities, for example the police and tax offices${privacy}. It keeps data as long as it needs it, and some records for up to seven years. You can ask for your data to be deleted, but there are exceptions${privacy}. Deleting your account therefore does not remove every trace at once.</p>
<h2>How to share less</h2>
<ol>
<li><strong>Use a new email address.</strong> It should not have your name in it, and nobody else should be able to read it. The platform sends its messages there.</li>
<li><strong>Choose a profile name you use nowhere else.</strong> People can search for a name they know from another network.</li>
<li><strong>Do not upload a photo of yourself.</strong> An empty profile picture tells nobody anything.</li>
<li><strong>Write less about yourself.</strong> Your workplace, your street and your full name do not belong in a chat.</li>
<li><strong>Pay from an account that only you can see.</strong> You can also put money into the OnlyFans wallet first and pay from there${onlyfansHelp('258/272/277')}. Then there are fewer lines on the statement.</li>
<li><strong>Protect your login.</strong> Use a password that you use nowhere else, and two-factor authentication where the platform has it.</li>
<li><strong>Log out on shared devices.</strong> Check that the browser did not save the password.</li>
</ol>
<h2>Is a free page more private?</h2>
<p>A little. A <a href="${h(slugs.free)}">free page</a> has no monthly payment, so there is no monthly line on your statement. But the platform still has your account data, and OnlyFans lists a valid payment card as something you need to subscribe${onlyfansHelp('258/263/265')}. With a <a href="${h(slugs.trials)}">free trial</a>, look at the end date: if it renews, a payment will show up.</p>
<h2>How to stop a payment from showing up again</h2>
<p>Switch off the renewal. On OnlyFans, a subscription renews at the current price until you do that${onlyfansHelp('258/263/265')}. On Fanvue, you cancel in the settings by the day before the renewal${fanvueHelp('7860541-how-do-i-cancel-a-subscription')}. You keep access until the paid period ends on both.</p>
<h2>What does this directory know?</h2>
<p>There is no account here, and this site sets no cookies. It does not record which creator you click on. Your browser saves your answer to the 18+ question for 30 days, and the server keeps a normal access log. The <a href="${h('privacy')}">privacy policy</a> has the details.</p>
<h2>In short</h2>
<p>OnlyFans knows who you are, and your bank knows that you paid. Other people only learn what you show them. A separate email address, a new profile name and a private bank statement cover most of it.</p>`,
  },
];
