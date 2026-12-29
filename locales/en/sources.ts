// Internal hrefs and the source note behind every platform statement: who says it, linked, and when we read it.
const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '') + '/').pathname;
export const h = (slug: string): string => (slug ? `${base}${slug}/` : base);

export const CHECKED_ON = '29 December 2026';
export const ext = (label: string, url: string): string => `<a href="${url}" rel="nofollow noopener">${label}</a>`;
export const src = (label: string, url: string): string => ` <span class="src">(${ext(label, url)}, checked ${CHECKED_ON})</span>`;

export const onlyfansHelp = (path: string): string => src('OnlyFans help', `https://onlyfans.com/help/${path}`);
export const fanslyHelp = (path: string): string => src('Fansly help', `https://help.fansly.com/en/articles/${path}`);
export const fanvueHelp = (path: string): string => src('Fanvue help', `https://help.fanvue.com/en/articles/${path}`);

/** How to stop a renewal, per platform. Used by the trials and free pages, so the wording and the sources stay the same. */
export const CANCEL_TABLE = `<div class="table-wrap" tabindex="0" role="region" aria-label="How to stop a renewal"><table>
<caption>How to stop a renewal, from the help pages of each platform</caption>
<thead><tr><th scope="col">Platform</th><th scope="col">Where to switch it off</th><th scope="col">What happens next</th></tr></thead>
<tbody>
<tr><th scope="row">OnlyFans</th><td>Your Following page, or the Auto-Renew switch on the creator’s account${onlyfansHelp('258/263/265')}</td><td>You keep access until the paid period ends${onlyfansHelp('258/263/267')}</td></tr>
<tr><th scope="row">Fansly</th><td>Subscriptions, then the cogwheel, then Disable Auto-Renew${fanslyHelp('12314286-what-is-auto-renew')}</td><td>You keep access until the end of the billing period${fanslyHelp('12314286-what-is-auto-renew')}</td></tr>
<tr><th scope="row">Fanvue</th><td>Settings, Payments &amp; Subscriptions, Manage My Subscriptions, Unsubscribe${fanvueHelp('7860541-how-do-i-cancel-a-subscription')}</td><td>Cancel by the day before the renewal date. You keep access until the paid period ends${fanvueHelp('7860541-how-do-i-cancel-a-subscription')}</td></tr>
</tbody></table></div>`;
