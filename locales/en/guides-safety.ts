// Magazine, clusters "Scams and safety" (overview: the safety page) and "Privacy and age checks" (overview: the magazine index).
// For adults, fan side only. A rule is explained with what follows from breaking it, never with a way around it.
import type { Article } from '@directory/core/site/types.ts';
import { fansly, fanvue, footer, G, hub, law, meta, table } from './guide-kit.ts';
import { ext } from './sources.ts';

const overview = `<a href="${hub.safety}">the safety guide for fans</a>`;

export const safetyGuides: Article[] = [
  {
    slug: 'pay-creator-outside-platform',
    title: 'Creators Who Want Payment Off the Platform: The Risk',
    description: 'Fansly treats a payment made outside the platform as non-refundable. Who to contact after paying by card, gift card, payment app, wire or crypto.',
    excerpt: 'A gift card code, a payment app or crypto instead of the platform’s checkout: what you could get back, by payment method.',
    ...meta,
    body: `
<p>Money you send a creator outside the platform falls outside the platform’s refund rules: Fansly calls such payments non-refundable. What you can get back depends on how you paid. A card payment can be reported to the card issuer. Cryptocurrency has no such protection, and with any method the money might be gone already.</p>
<h2>What do the platforms say about paying outside?</h2>
<p>Fansly treats agreements and transactions made outside its platform as non-refundable, because it can’t verify them, and tells users to keep all agreements and payments on the platform${fansly.refund}. Fanvue lists “Taking payments or meetings off Fanvue” among the common reasons for restricting, suspending or banning an account${fanvue.banned}.</p>
<h2>What can I get back, by payment method?</h2>
${table('Who to contact after paying outside a platform', 'Who to contact, by how you paid', ['You paid with', 'Contact', 'Ask for'], [
    ['Credit card', 'The card issuer', 'A refund'],
    ['Debit card or bank transfer', 'Your bank or credit union', 'A refund, or the payment reversed'],
    ['Gift card', 'The gift card issuer', 'A refund. Keep the card and the receipt'],
    ['Payment app', 'The payment app', 'The payment reversed and refunded'],
    ['Wire transfer', 'The wire transfer company', 'A refund'],
    ['Cryptocurrency', 'The exchange or ATM operator', 'The transaction reversed. It can be hard to get back'],
  ])}
<p>Source: the US Federal Trade Commission, which says to do this immediately${law.ftcScam}. It adds a warning that applies to every row: your money might be gone already. Cryptocurrency payments don’t have the legal protections that card payments have. For a card payment, the deadlines are in <a href="${G.refund}">when your card issuer can reverse a charge</a>.</p>
<h2>A creator asked for a gift card code. Is that how the platform works?</h2>
<p>No. Fansly does let you turn a store gift card into wallet funds. That starts on your Fansly Payments page and runs through its partner PayGarden. Fansly says never to send a full gift card number or PIN to anyone, including its own Support${fansly.giftCard}. A code typed into a chat is a payment to a person, not to the platform. What the official exchange gives you is in <a href="${G.wallet}">what wallet credit is worth</a>.</p>
<h2>Is this really the creator?</h2>
<p>You can’t tell from a name and photos. Compare the handle with the one on the creator’s own page, character by character. An account that wants money by another route, or wants to move the chat to another app first, gives you no way to check who is behind it.</p>
<h2>Someone offers to get my money back for a fee. Should I pay?</h2>
<p>No. The FTC calls this a recovery scam: anyone who contacts you and asks for an upfront fee is a scammer, and government agencies will never ask for money to help you get a refund${law.ftcRecovery}.</p>
<h2>I already paid. What do I do today?</h2>
<ol>
<li>Stop paying, whatever reason you are given for one more payment.</li>
<li>Contact the company in the table above today. Speed matters.</li>
<li>Keep the messages, the account’s handle and your receipts.</li>
<li>In the US, the FTC takes reports of scammers at ${ext('ReportFraud.ftc.gov', 'https://reportfraud.ftc.gov/')}${law.ftcScam}.</li>
</ol>
<p>If the person now threatens to expose you unless you pay more, that is blackmail: read <a href="${G.blackmail}">what to do about online blackmail</a>.</p>
<p>Next step: ${overview} shows how to check an address before you pay anywhere.</p>
${footer}`,
  },
  {
    slug: 'online-blackmail-what-to-do',
    title: 'Online Blackmail: What to Do',
    description: 'Don’t pay and don’t keep talking. Keep the messages as evidence and report it. Which services help adults in the UK and the US, and what to do if you paid.',
    excerpt: 'Someone threatens to share private images or to tell people about your account. The first hour, and who helps.',
    ...meta,
    body: `
<p>Don’t pay, and don’t keep talking. Keep the messages as evidence, then report the account and tell the police. This guide is for adults, like the rest of this site.</p>
<h2>Should I pay to make it stop?</h2>
<p>No. The UK’s Revenge Porn Helpline says not to pay any money or meet any demands, and not to negotiate${law.helpline}. For threatening emails, the National Cyber Security Centre warns that paying will likely encourage more scams${law.ncsc}.</p>
<h2>What do I do in the first hour?</h2>
<ol>
<li><strong>Stop replying.</strong> Don’t argue, explain or bargain.</li>
<li><strong>Save the evidence.</strong> Take screenshots of the messages with the threats, of any bank details you were sent and of any other relevant communication${law.helpline}.</li>
<li><strong>Report the account</strong> on the platform where it contacted you, using that platform’s own report function.</li>
<li><strong>Lock your accounts.</strong> If they mention a password of yours, change it everywhere you used it: see <a href="${G.hacked}">the first steps for a hacked account</a>.</li>
<li><strong>Tell the police.</strong> In the UK, call 101${law.helpline}. In the US, you can report to the FBI at ${ext('IC3', 'https://www.ic3.gov/')}${law.ic3}.</li>
</ol>
<h2>Is it an email sent to thousands, or a person who knows me?</h2>
<p>An email that claims to have recorded you, sometimes quoting a password of yours as “proof”, is usually a phishing scam sent to many people. Don’t engage with it. In the UK, forward it to report@phishing.gov.uk, and change the password if you still use it anywhere${law.ncsc}. How to check a suspicious message is in <a href="${G.email}">is this email real</a>.</p>
<p>A person you have chatted with who now demands money is a different case. Follow the steps above. In the UK, threatening to share an intimate image without consent is against the law${law.helpline}.</p>
<h2>Who can help me?</h2>
${table('Services that help adults with online blackmail', 'Help for adults', ['Service', 'What it does'], [
    ['Revenge Porn Helpline (UK, 18 and over)', 'Advice by phone on 0345 6000 459, Monday to Friday, 10:00 to 16:00, except bank holidays'],
    ['StopNCII.org (18 and over, for images you are in)', 'Makes a digital fingerprint of the image on your own device and shares only that with participating companies, so they can detect and remove copies'],
    ['Police', 'UK: 101. US: the FBI’s IC3 website'],
    ['Victim Support (UK)', 'Support by phone on 0808 168 9111'],
  ])}
<p>Sources: Revenge Porn Helpline${law.helplineHome}; StopNCII.org${law.stopNcii}; NCSC, which names Victim Support${law.ncsc}. Check the helpline’s site for its current opening times before you call.</p>
<h2>They threaten to tell my family or employer that I subscribe. Is that different?</h2>
<p>The steps are the same: don’t pay, keep the evidence, report it. To judge what someone could really know, read <a href="${G.privacy}">what a creator, your bank and your inbox can see</a>.</p>
<h2>I already paid. What now?</h2>
<p>Don’t pay again. The helpline says it will not be enough and they will come back and demand more${law.helpline}. Report it to the police even though you paid. In the UK, the NCSC tells people who paid after a scam email to call 101${law.ncsc}. Then contact the company you paid through, today. Who that is for each payment method is in <a href="${G.offPlatform}">what you can get back after paying off the platform</a>.</p>
<h2>Should I delete the chat or my account?</h2>
<p>Not before you have saved the evidence. After that, block the account. We can’t take reports here, and you should never send private images or screenshots to this directory.</p>
<p>Next step: ${overview} covers fake sites, unexpected charges and stolen passwords.</p>
${footer}`,
  },
  {
    slug: 'fan-account-hacked',
    title: 'Fan Account Hacked: First Steps',
    description: 'Secure your email first, then the fan account: devices, password, two-factor sign-in. The steps on Fansly and Fanvue, and who to call about payments.',
    excerpt: 'Email first, then devices, password and two-factor sign-in. The order matters, and so does who you call about payments.',
    ...meta,
    body: `
<p>Secure your email account first, then the fan account. Whoever controls your inbox can reset your password again, so the order is: email, signed-in devices, password, two-factor sign-in.</p>
<h2>In which order do I lock someone out?</h2>
<ol>
<li><strong>Email.</strong> Change the password of the email account linked to the platform and turn on two-factor sign-in with your email provider. Both platforms tell you to do this, and Fanvue puts it first when you can’t log in${fansly.hacked}${fanvue.hacked}.</li>
<li><strong>Devices.</strong> On Fanvue, Settings → Account → Password and security lists every device signed in to your account. Log out any you don’t recognise, or choose “Log out of all devices”${fanvue.hacked}.</li>
<li><strong>Password.</strong> Set a strong one that you use nowhere else.</li>
<li><strong>Two-factor sign-in.</strong> Turn it on with an authenticator app (see below).</li>
<li><strong>Activity.</strong> Go through recent messages, purchases and subscriptions for anything you didn’t do${fanvue.hacked}.</li>
</ol>
<h2>Where do I turn on two-factor sign-in?</h2>
${table('Two-factor sign-in on Fansly and Fanvue', 'Where the setting is', ['', 'Fansly', 'Fanvue'], [
    ['Path', 'Settings → Account → Setup 2 Factor Authentication', 'Settings → Account → Password &amp; Security'],
    ['Method', 'Authenticator app, by QR code, or codes by email', 'Authenticator app, by QR code. You can also sign in with a passkey'],
    ['If you lose the app', 'Support removes 2FA after verifying your identity', 'Support turns it off after confirming you own the account'],
  ])}
<p>Sources: Fansly${fansly.twoFa}; Fanvue${fanvue.twoFa}. Never share the QR code: Fansly warns that it can give others access to your account.</p>
<h2>I can’t log in any more. What now?</h2>
<p>Secure your email, then reset the password from the sign-in page. If that fails, contact support. Fanvue asks for your username, the email address on the account and what happened, and will verify your identity. Don’t send your password or 2FA codes${fanvue.hacked}. Fansly helps you back in after verifying that you are the rightful owner${fansly.hacked}.</p>
<p>If Fanvue asks you for a 2FA code you never set up, someone else may have turned it on. Contact Fanvue straight away${fanvue.twoFa}.</p>
<h2>There are payments I didn’t make. Bank or platform first?</h2>
<p>If someone has your card details, call your bank on the number on the card and have the card blocked.</p>
<p>A dispute is a separate step. Fanvue asks you to contact it before raising a chargeback, because a chargeback permanently closes your account${fanvue.hacked}. If you want to keep the account, report the payments to Fanvue first. The bank’s deadlines for reporting are in <a href="${G.refund}">when your card issuer can reverse a charge</a>. What each platform refunds is in <a href="${G.refunds}">the refund rules</a>, and <a href="${G.shift}">how to check a Fanvue charge</a> helps you sort your own payments from the rest.</p>
<h2>How did they get in?</h2>
<p>We can’t tell you which way it was. A link in a fake message is one route. Fanvue says it only emails from an @fanvue.com address and never sends in-app messages, so a message inside the app that claims to be from Fanvue is fake${fanvue.phishing}. Before you click anything in an email, read <a href="${G.email}">how to check whether an email is real</a>. A password you also used on another site, or typed into an “unlock” tool, opens the account as well.</p>
<p>Next step: ${overview} has the checks for addresses, charges and downloads.</p>
${footer}`,
  },
  {
    slug: 'age-check-selfie-id',
    title: 'Why Fan Sites Ask for a Selfie',
    description: 'The law in the UK, other countries and some US states requires an age check before adult content. Who runs it, who keeps what, and what if you refuse.',
    excerpt: 'Which countries and US states require an age check, who runs it, what the platform keeps, and what refusing costs.',
    ...meta,
    body: `
<p>Usually because the law where you are requires the platform to check that you are an adult before it shows adult content. A verification company runs the check. Fansly says it receives only the confirmation, and Fanvue says it keeps the result and the date, not your selfie.</p>
<h2>Where will I be asked?</h2>
${table('Age checks on Fansly and Fanvue', 'The age check, by platform', ['', 'Fansly', 'Fanvue'], [
    ['Countries', 'UK, Australia, Brazil, Germany', 'UK, France, Germany, Italy, Ireland, Australia'],
    ['US states', '12 states, listed below', 'A number of states, not listed'],
    ['When', 'Usually at login or when you select adult content', 'When you first view or search for adult content'],
    ['Who runs it', 'Ondato', 'Ondato'],
    ['What you give', 'A live selfie, sometimes a government ID', 'A selfie, sometimes a photo of your ID'],
    ['What the platform keeps', 'Confirmation that you are verified', 'The result and the date'],
  ])}
<p>Sources: Fansly for countries${fansly.ageGlobal} and US states${fansly.ageUS}; Fanvue${fanvue.age}. Fansly’s states are Alabama, Florida, Georgia, Kansas, Louisiana, North Carolina, North Dakota, Oklahoma, South Carolina, South Dakota, Tennessee and Texas.</p>
<h2>Which laws are behind it?</h2>
<p>In the UK, the Online Safety Act. It lists pornographic content among the content that under-18s must be kept from${law.osa61}. A service where users share content, and which under-18s are likely to use, must use age verification or age estimation that is highly effective at telling whether a user is under 18, unless its terms ban that content for all users${law.osa12}. A service that publishes pornographic content itself has the same duty${law.osa81}. Fansly also names Australia’s Online Safety Act 2021, Brazil’s ECA Digital and Germany’s JMStV${fansly.ageGlobal}.</p>
<p>In the US, the Supreme Court upheld a Texas law in June 2025. It requires age verification, by government-issued ID or transactional data, on commercial websites where more than one-third of the content is sexual material that the law bars for under-18s. The Court counted at least 21 other states with similar laws${law.paxton}.</p>
<h2>Who sees my selfie or ID?</h2>
<p>The verification company, Ondato. Fansly says Ondato doesn’t store your selfie or ID and that Fansly receives only the confirmation${fansly.ageGlobal}. Fanvue says it keeps only the result, pass or fail, and the date, and not the selfie${fanvue.age}. These are the platforms’ own statements. We can’t check them from outside.</p>
<h2>What happens if I refuse?</h2>
<p>You don’t see adult content. On Fanvue you can still browse non-adult content and manage your settings${fanvue.age}. On Fansly there is a cost: no refund is given if you refuse the check or can’t complete it, for example because your ID has expired${fansly.refund}. So do the check before you subscribe or top up, not after. The other cases are in <a href="${G.refunds}">the refund rules of Fansly and Fanvue</a>.</p>
<h2>Is there a way around the check?</h2>
<p>Not one we describe, and trying has a price. Fanvue says that trying to get around age verification can lead to your account being closed${fanvue.age}. Fanvue credits aren’t refunded when an account is closed${fanvue.methods}.</p>
<h2>The check failed. What can I try?</h2>
<p>Photo quality is the most common reason: use good light, keep your face centred and uncovered, hold the device steady, or use your phone’s camera. Fanvue doesn’t verify anyone manually${fanvue.age}. If you are verified and still see nothing, check the content filter, which is a separate setting on Fanvue.</p>
<h2>A creator or another website asks for my ID. Should I send it?</h2>
<p>Never. Start the check only from the platform you opened yourself. Fanvue opens its provider, Ondato, in a new tab or window, and asks when you first try to view or search for adult content${fanvue.age}. A free <a href="${G.follow}">follow</a> doesn’t spare you the check. A creator has no reason to see your ID, and neither does this directory. First <a href="${hub.safety}#check-link">check that you are on the official address</a>. What else an account reveals about you is in <a href="${G.privacy}">is OnlyFans anonymous</a>.</p>
<p>Next step: <a href="${hub.magazine}">all guides on privacy and payments</a>.</p>
${footer}`,
  },
];
