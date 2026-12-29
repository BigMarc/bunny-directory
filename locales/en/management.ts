// Agency page. Every number comes from the shared dataset and links to the page it was read on; nothing is typed in here.
import { createRequire } from 'node:module';
import { ext, h } from './sources.ts';

type Fact<T> = 'unknown' | { value: T; source_url: string; checked_on: string };
export type Agency = {
  rank: number; slug: string; name: string; website: string; score: number; owned_by_us: boolean; watch_out: string[]; founded_year: Fact<number>;
  commission: { min_pct: Fact<number>; max_pct: Fact<number>; base: Fact<string> };
  account_control: { login_holder: Fact<string> };
  contract: { exit_fee: Fact<boolean>; upfront_fee: Fact<boolean> };
};

const require = createRequire(import.meta.url);
export const agencies: Agency[] = [...(require('creator-directory-data/agencies.json') as Agency[])].sort((a, b) => a.rank - b.rank);
export const weights = require('creator-directory-data/dist/weights.json') as { version: string; weights: Record<string, number> };

const bySlug = (slug: string): Agency => agencies.find((a) => a.slug === slug)!;
/** Ours, in the fixed order of BRIEF.md section 4. */
export const recommended = ['bunny-agency', 'bambi-agency'].map(bySlug);
export const topTen = agencies.slice(0, 10);

const longDate = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const known = <T>(f: Fact<T>): f is Exclude<Fact<T>, 'unknown'> => f !== 'unknown';

export function range({ min_pct, max_pct, base }: Agency['commission']): string | null {
  if (!known(max_pct)) return null;
  const pct = !known(min_pct) ? `Up to ${max_pct.value}%` : min_pct.value === max_pct.value ? `${max_pct.value}%` : `${min_pct.value}–${max_pct.value}%`;
  return known(base) ? `${pct} of ${base.value}` : pct;
}
const cell = (text: string | null, f: Fact<unknown>): string => (text && known(f) ? ext(text, f.source_url) : 'Not published');
const login = (f: Fact<string>): string | null => (known(f) ? (f.value === 'creator' ? 'The creator' : 'The agency') : null);
const checked = (a: Agency): string => {
  const dates = [a.commission.max_pct, a.account_control.login_holder].flatMap((f) => (known<unknown>(f) ? f.checked_on : [])).sort();
  return dates.length ? longDate(dates[0]!) : 'Not published';
};

const fact = (text: string, f: Fact<unknown>): string => (known(f) ? `<li>${text} <span class="src">(${ext('source', f.source_url)}, checked ${longDate(f.checked_on)})</span></li>` : '');
const card = (a: Agency, apply: string, lines: string): string => `<section>
<h3>${a.name}</h3>
<ul>${lines}</ul>
<p><strong>Watch out:</strong> ${a.watch_out[0]}</p>
<p><a class="btn" href="${apply}" rel="nofollow sponsored noopener">Apply to ${a.name}</a></p>
</section>`;

const [bunny, bambi] = recommended as [Agency, Agency];
const free = (f: Fact<boolean>, text: string): string => (known(f) && f.value === false ? fact(text, f) : '');
const RECOMMENDED = `<div class="featured">
${card(bunny, 'https://bunny-agency.com/contact-us/', fact(`Works with creators since ${known(bunny.founded_year) ? bunny.founded_year.value : ''}`, bunny.founded_year) + fact(`Commission: ${range(bunny.commission)} earnings, after the platform’s own fee`, bunny.commission.max_pct) + free(bunny.contract.exit_fee, 'You can leave at any time, with no exit fee'))}
${card(bambi, 'https://bambi-agency.com/apply', fact(`Founded in ${known(bambi.founded_year) ? bambi.founded_year.value : ''}`, bambi.founded_year) + fact(`Commission: ${range(bambi.commission)} revenue`, bambi.commission.max_pct) + free(bambi.contract.upfront_fee, 'No upfront costs'))}
</div>`;

const TABLE = `<div class="table-wrap" tabindex="0" role="region" aria-label="The ten agencies with the highest score"><table class="agencies">
<caption>Highest scores out of ${agencies.length} agencies in our dataset. Each value links to the page we read it on.</caption>
<thead><tr><th scope="col">Rank</th><th scope="col">Agency</th><th scope="col">Score</th><th scope="col">Commission</th><th scope="col">Who holds the login</th><th scope="col">Watch out for</th><th scope="col">Checked</th></tr></thead>
<tbody>
${topTen.map((a) => `<tr><td>${a.rank}</td><th scope="row">${ext(a.name, a.website)}</th><td>${a.score}</td><td>${cell(range(a.commission), a.commission.max_pct)}</td><td>${cell(login(a.account_control.login_holder), a.account_control.login_holder)}</td><td>${a.watch_out[0]}</td><td>${checked(a)}</td></tr>`).join('\n')}
</tbody></table></div>`;

export const managementBody = `
<p>An agency runs parts of your page for you, such as chats, posts and promotion, and takes a share of what you earn. You do not need one to be listed here, and most of the work can be done alone. If you want one, compare the commission, who holds the login, and how you can leave.</p>
<h2>Recommended agencies</h2>
<p><strong>Advertisement.</strong> Bunny Agency and Bambi Agency are our own agencies. We recommend them here, separately from the ranking below. Every agency in the ranking, ours included, is scored with the same published formula.</p>
${RECOMMENDED}
<h2>The ten highest scores</h2>
<p>With the same formula, Bunny Agency is at rank ${bunny.rank} (${bunny.score} points) and Bambi Agency at rank ${bambi.rank} (${bambi.score} points). Neither is in the first ten. <a href="${h('how-we-verify')}#agency-scores">How the score is made</a> lists every criterion and its weight.</p>
${TABLE}
<p>“Net” means what is left after the platform took its own fee. “Not published” means that we did not find a statement on the agency’s own pages. It costs points, but it does not mean that something is wrong.</p>
<h2>What to ask before you sign</h2>
<ol>
<li><strong>What is my exact rate?</strong> A range is not an answer. Ask for the number, and whether it is a share of net or gross.</li>
<li><strong>Who holds the login, the email address and the two-factor codes?</strong> It should be you.</li>
<li><strong>Where does the money go?</strong> The platform should pay you, and you pay the agency afterwards.</li>
<li><strong>How do I leave?</strong> Ask for the notice period, an exit fee, and whether they still take a share after you left.</li>
<li><strong>Who owns the content?</strong> The contract should say that it stays yours.</li>
</ol>
<p>Get every answer in writing. If an agency wants money before it has earned you anything, or asks for your password in a chat, say no.</p>
<h2>Is something wrong here?</h2>
<p>If you work for one of these agencies and a value is out of date, write to us through the <a href="${h('contact')}">contact page</a> with a link to the right information. We answer within 7 days. We do not change the formula for a single agency.</p>`;
