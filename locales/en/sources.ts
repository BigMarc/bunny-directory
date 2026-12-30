// Internal hrefs and the source note behind every platform statement: who says it, linked, and when we read it.
const base = new URL((process.env.SITE_URL ?? 'http://localhost:4321').replace(/\/+$/, '') + '/').pathname;
export const h = (slug: string): string => (slug ? `${base}${slug}/` : base);

export const CHECKED_ON = '29 December 2026';
export const ext = (label: string, url: string): string => `<a href="${url}" rel="nofollow noopener">${label}</a>`;
export const src = (label: string, url: string, on: string = CHECKED_ON): string => ` <span class="src">(${ext(label, url)}, checked ${on})</span>`;

export const editorialNote = `<p class="src"><a href="${h('about')}">Free OnlyFans Creators editorial team</a> · Updated ${CHECKED_ON} · <a href="${h('contact')}">Suggest a correction</a></p>`;
export const fanslyHelp = (path: string): string => src('Fansly help', `https://help.fansly.com/en/articles/${path}`);
export const fanvueHelp = (path: string): string => src('Fanvue help', `https://help.fanvue.com/en/articles/${path}`);

export const termsSource = ['OnlyFans terms', 'https://onlyfans.com/terms'] as const;
export const onlyfansTerms = src(...termsSource);
export const trialAdvice = src('FTC trial checklist', 'https://consumer.ftc.gov/articles/getting-and-out-free-trials-auto-renewals-and-negative-option-subscriptions');
