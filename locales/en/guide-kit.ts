// Shared by the magazine files: byline, dates, article addresses and every source the topic guides cite.
// A source note is the name of who says it, a link and the day we read it (READ). Re-read the page before changing READ.
import { slugs } from './slugs.ts';
import { h, src } from './sources.ts';

const author = process.env.AUTHOR_NAME?.trim();
export const byline = author ? { author } : { author: 'Editorial team, Free OnlyFans Creators', authorHref: `${h('about')}#editorial-team` };
export const NEW = '2026-12-30';
export const READ = '30 December 2026';
export const footer = `<p class="src"><a href="${h('contact')}">Suggest a correction</a> · <a href="${h('update-policy')}">How we date our sources</a></p>`;

export const article = (slug: string): string => h(`${slugs.magazine}/${slug}`);
export const G = {
  refund: article('onlyfans-refund-chargeback-for-fans'),
  email: article('onlyfans-email-real-or-scam'),
  leaks: article('onlyfans-leaks-legal-safe'),
  privacy: article('is-onlyfans-anonymous-billing-privacy'),
  search: article('onlyfans-search-not-working'),
  ppv: article('ppv-paid-posts-messages-explained'),
  follow: article('follow-vs-subscribe-fansly-fanvue'),
  charge: article('why-charge-is-higher-than-price'),
  deals: article('discounts-bundles-renewal-price'),
  cancel: article('cancel-fansly-fanvue-subscription'),
  uk: article('uk-subscription-rules-2027'),
  del: article('delete-fansly-fanvue-account'),
  wallet: article('wallet-credit-gift-card-crypto'),
  declined: article('card-declined-fanvue'),
  refunds: article('fansly-fanvue-refund-rules'),
  locked: article('paid-but-content-locked-or-gone'),
  shift: article('shift-holdings-ltd-charge'),
  offPlatform: article('pay-creator-outside-platform'),
  blackmail: article('online-blackmail-what-to-do'),
  hacked: article('fan-account-hacked'),
  ageCheck: article('age-check-selfie-id'),
};
export const hub = { free: h(slugs.free), trials: h(slugs.trials), magazine: h(slugs.magazine), safety: h('safety-for-fans') };

const fy = (path: string): string => src('Fansly help', `https://help.fansly.com/en/articles/${path}`, READ);
const fv = (path: string): string => src('Fanvue help', `https://help.fanvue.com/en/articles/${path}`, READ);
const note = (label: string, url: string): string => src(label, url, READ);

export const fansly = {
  wallet: fy('10544581-general-fan-wallet-information'),
  refund: fy('10544590-requesting-a-refund'),
  currency: fy('10544591-what-currency-does-fansly-use'),
  ageGlobal: fy('11845000-global-age-verification-requirement'),
  ageUS: fy('12871972-u-s-age-verification-requirement'),
  follow: fy('12313819-difference-between-following-and-subscribing'),
  autoRenew: fy('12314286-what-is-auto-renew'),
  manage: fy('12314322-managing-subscriptions'),
  length: fy('12314425-how-long-does-a-subscription-last'),
  deals: fy('12314521-special-subscription-deals'),
  tiers: fy('12314338-changing-subscription-tiers'),
  tips: fy('12314539-tipping-creators'),
  dispute: fy('12314588-disputing-a-transaction'),
  purchased: fy('12314594-my-purchased-content'),
  cantSee: fy('12314377-subscribed-but-can-t-see-creator-s-content'),
  media: fy('10544527-downloading-media-on-fansly'),
  inactive: fy('12328836-what-is-an-inactive-status-charge'),
  del: fy('17297498-how-to-delete-my-account'),
  hacked: fy('12328816-what-to-do-if-you-think-your-account-was-hacked'),
  twoFa: fy('12328802-securing-account-with-2fa'),
  secure: fy('10544579-is-my-account-information-secure'),
  crypto: fy('14288753-how-to-add-funds-with-crypto-crypto-wallet-top-up'),
  giftCard: fy('19247039-how-to-add-funds-with-a-gift-card'),
  giftCode: fy('13381479-fansly-gift-codes'),
};

export const fanvue = {
  statement: fv('10476796-how-does-fanvue-show-up-on-my-bank-statement'),
  unknownCharge: fv('18352097-i-don-t-recognise-a-charge-from-fanvue'),
  whyCharged: fv('18351404-why-was-i-charged-renewals-free-trials-and-pending-charges'),
  subs: fv('7860795-how-do-fanvue-subscriptions-work'),
  cancel: fv('7860541-how-do-i-cancel-a-subscription'),
  refund: fv('7860540-can-i-get-a-refund'),
  chargeback: fv('18352217-chargebacks-what-happens-if-i-dispute-a-payment-with-my-bank'),
  methods: fv('7860539-payment-methods-on-fanvue'),
  declined: fv('7860518-for-fans-issues-with-adding-a-card-or-making-a-payment'),
  vat: fv('7860519-vat-for-fans-what-it-is-and-when-you-pay-it'),
  follow: fv('7860616-how-does-the-follow-for-free-feature-work'),
  age: fv('14184584-age-verification-on-fanvue'),
  del: fv('14186002-how-to-edit-or-delete-my-fan-account'),
  removed: fv('14136366-what-happens-if-a-creator-s-account-or-content-is-removed'),
  cantSee: fv('18351812-i-paid-but-can-t-see-the-content'),
  noReply: fv('14357680-a-creator-isn-t-responding-to-my-messages-what-can-i-do'),
  ai: fv('14290142-how-do-i-know-if-a-creator-is-ai'),
  hacked: fv('7860478-i-think-my-fanvue-account-has-been-hacked'),
  twoFa: fv('17505253-two-factor-authentication-2fa'),
  phishing: fv('10705957-how-to-protect-yourself-from-phishing-and-impersonators'),
  banned: fv('8046997-why-is-my-account-banned-suspended'),
};

const SI = 'https://www.legislation.gov.uk/uksi/2026/1275/made';
const DMCC = 'https://www.legislation.gov.uk/ukpga/2024/13/part/4/chapter/2';
export const law = {
  si: (reg: string): string => note(`Consumer Subscription Contracts (Cancellation and Information) Regulations 2026, reg. ${reg}`, SI),
  dmcc: (section: string): string => note(`Digital Markets, Competition and Consumers Act 2024, s. ${section}`, DMCC),
  guidance: note('GOV.UK guidance on subscription contracts, December 2026', 'https://www.gov.uk/government/publications/subscription-contracts'),
  ccr37: note('Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, reg. 37', 'https://www.legislation.gov.uk/uksi/2013/3134/regulation/37'),
  usc8403: note('15 U.S.C. § 8403', 'https://www.law.cornell.edu/uscode/text/15/8403'),
  cfpb: note('CFPB: stopping automatic payments', 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-stop-automatic-payments-from-my-bank-account-en-2023/'),
  vat: note('GOV.UK: VAT on digital services to consumers', 'https://www.gov.uk/guidance/the-vat-rules-if-you-supply-digital-services-to-private-consumers'),
  ftcScam: note('FTC: what to do if you were scammed', 'https://consumer.ftc.gov/articles/what-do-if-you-were-scammed'),
  ftcRecovery: note('FTC: refund and recovery scams', 'https://consumer.ftc.gov/articles/refund-and-recovery-scams'),
  ftcDispute: note('FTC: disputing credit card charges', 'https://consumer.ftc.gov/articles/using-credit-cards-and-disputing-charges'),
  ncsc: note('NCSC: sextortion emails', 'https://www.ncsc.gov.uk/guidance/sextortion-scams-how-to-protect-yourself'),
  helpline: note('Revenge Porn Helpline', 'https://revengepornhelpline.org.uk/information-and-advice/need-help-and-advice/sextortion-and-webcam-blackmail/'),
  helplineHome: note('Revenge Porn Helpline, contact details', 'https://revengepornhelpline.org.uk/'),
  stopNcii: note('StopNCII.org', 'https://stopncii.org/'),
  ic3: note('FBI guidance on sextortion', 'https://www.ic3.gov/PSA/2021/PSA210902'),
  osa12: note('Online Safety Act 2023, s. 12', 'https://www.legislation.gov.uk/ukpga/2023/50/section/12'),
  osa61: note('Online Safety Act 2023, s. 61', 'https://www.legislation.gov.uk/ukpga/2023/50/section/61'),
  osa81: note('Online Safety Act 2023, s. 81', 'https://www.legislation.gov.uk/ukpga/2023/50/section/81'),
  paxton: note('Free Speech Coalition v. Paxton, US Supreme Court, 27 June 2025', 'https://www.supremecourt.gov/opinions/24pdf/23-1122_3e04.pdf'),
};

// The site's table markup (see magazine.ts): a scrollable region, column headers and a row header per line.
export const table = (label: string, caption: string, head: string[], rows: string[][]): string =>
  `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table class="costs">
<caption>${caption}</caption>
<thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>
${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;
export const meta = { published: NEW, modified: NEW, ...byline };
