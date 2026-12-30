// Agency page. Every number comes from the shared dataset and links to the page it was read on; nothing is typed in here.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { editorial } from './editorial.ts';
import { ext, h } from './sources.ts';

type Fact<T> = 'unknown' | { value: T; source_url: string; checked_on: string; quote?: string };
export type Agency = {
  rank: number; slug: string; name: string; website: string; score: number; owned_by_us: boolean; watch_out: string[]; founded_year: Fact<number>;
  points: Record<string, number>; weights_version: string;
  commission: { min_pct: Fact<number>; max_pct: Fact<number>; base: Fact<string>; notes: Fact<string> };
  account_control: { login_holder: Fact<'creator' | 'agency' | 'shared'> };
  contract: { exit_fee: Fact<boolean>; upfront_fee: Fact<boolean>; notice_period_days: Fact<number> };
};

const require = createRequire(import.meta.url);
const bytes = readFileSync(require.resolve('creator-directory-data/agencies.json'));
const research = require('creator-directory-data/dist/research.json') as {
  agencies_sha256: string; weights_version: string; readable_count: number;
  checked_from: string; checked_to: string; valid_through: string; notice_basis: Record<string, string>;
};
export const agencies = (JSON.parse(bytes.toString()) as Agency[]).sort((a, b) =>
  a.rank - b.rank || a.name.localeCompare(b.name, 'en') || a.slug.localeCompare(b.slug));
export const weights = require('creator-directory-data/dist/weights.json') as { version: string; weights: Record<string, number> };
if (createHash('sha256').update(bytes).digest('hex') !== research.agencies_sha256 || weights.version !== research.weights_version)
  throw new Error('Agency evidence and score snapshot differ');
if (agencies.some((a) => a.weights_version !== weights.version || !Number.isInteger(a.rank) || !Number.isFinite(a.score))) throw new Error('Incomplete agency ranking in the shared dataset');

const bySlug = (slug: string): Agency => {
  const agency = agencies.find((a) => a.slug === slug);
  if (!agency) throw new Error(`Missing recommended agency in the shared dataset: ${slug}`);
  return agency;
};
/** Ours, in the fixed order of BRIEF.md section 4. */
export const recommended = ['bunny-agency', 'bambi-agency'].map(bySlug);
export const topTen = agencies.slice(0, 10);

const longDate = (iso: string): string => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const known = <T>(f: Fact<T>): f is Exclude<Fact<T>, 'unknown'> => f != null && f !== 'unknown';
const escape = (text: string) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const source = (label: string, url: string) => {
  if (!/^https?:\/\//i.test(url)) throw new Error('Invalid agency source URL');
  return ext(escape(label), escape(url));
};

export function range({ min_pct, max_pct, base }: Omit<Agency['commission'], 'notes'>): string | null {
  if (!known(max_pct)) return null;
  const pct = !known(min_pct) ? `Up to ${max_pct.value}%` : min_pct.value === max_pct.value ? `${max_pct.value}%` : `${min_pct.value}–${max_pct.value}%`;
  return known(base) ? `${pct} of ${base.value}` : pct;
}
const cell = (text: string | null, f: Fact<unknown>): string => text && known(f)
  ? `${source(text, f.source_url)} <span class="src">(checked ${longDate(f.checked_on)})</span>` : 'Not published';
const login = (f: Agency['account_control']['login_holder']) => cell(known(f) ? { creator: 'The creator', agency: 'The agency', shared: 'Shared' }[f.value] : null, f);
// The notice period can change after the first month. A single day count can hide that condition.
const notice = (a: Agency) => {
  const f = a.contract.notice_period_days;
  if (!known(f)) return 'Not published';
  const basis = research.notice_basis[a.slug];
  const days = `${f.value} ${f.value === 1 ? 'day' : 'days'}`;
  const note = basis === 'converted' ? ` Scored as ${days}.` : basis === 'range_upper' ? ` Upper bound used for scoring · ${days}.` : '';
  return cell(f.quote ?? days, f) + note;
};
const commission = (c: Agency['commission']) => cell(known(c.max_pct) ? (known(c.notes) ? range(c) : c.max_pct.quote ?? range(c)) : null, c.max_pct)
  + (known(c.max_pct) && !known(c.base) ? ' (base not published)' : '');
const review = (a: Agency) => {
  const { notes } = a.commission;
  const caution = known(notes) ? cell(notes.value, notes) : '';
  const advice = editorial[a.slug];
  if (!advice) return caution || escape(a.watch_out[0] ?? 'Check the terms in your contract.');
  return `${caution}<details${caution ? '' : ' open'}><summary>What to check</summary><p>${escape(advice)}</p></details>`;
};
const card = (a: Agency, apply: string, lines: string): string => `<section>
<h3>${escape(a.name)}</h3>
<ul>
<li>${known(a.founded_year) ? cell(`${a === bunny ? 'Works with creators since' : 'Founded in'} ${a.founded_year.value}`, a.founded_year) : 'Founding year · Not published'}</li>
<li>Commission · ${commission(a.commission)}</li>
<li>Login · ${login(a.account_control.login_holder)}</li>
${lines}
</ul>
<p><strong>Watch out</strong></p>
${review(a)}
<p><a class="btn" href="${apply}" rel="nofollow sponsored noopener">Apply to ${escape(a.name)}</a></p>
</section>`;

const [bunny, bambi] = recommended as [Agency, Agency];
const free = (f: Fact<boolean>, text: string): string => known(f) && f.value === false ? `<li>${cell(text, f)}</li>` : '';
const RECOMMENDED = `<div class="featured">
${card(bunny, 'https://bunny-agency.com/contact-us/', free(bunny.contract.exit_fee, known(bunny.contract.notice_period_days) && bunny.contract.notice_period_days.value === 0 ? 'You can leave at any time, with no exit fee' : 'No exit fee'))}
${card(bambi, 'https://bambi-agency.com/apply', free(bambi.contract.upfront_fee, 'No upfront fee') + free(bambi.contract.exit_fee, 'No cancellation fee') + `<li>Notice to leave · ${notice(bambi)}</li>`)}
</div>`;

const TABLE = `<div class="table-wrap" tabindex="0" role="region" aria-label="The ten agencies with the highest score"><table class="agencies">
<caption>Highest scores out of ${agencies.length} agencies. Follow a linked term to read its source.</caption>
<thead><tr><th scope="col">Rank</th><th scope="col">Agency</th><th scope="col">Score</th><th scope="col">Commission guide</th><th scope="col">Who holds the login</th><th scope="col">Watch out for</th><th scope="col">Notice to leave</th></tr></thead>
<tbody>
${topTen.map((a) => `<tr><td>${a.rank}</td><th scope="row">${source(a.name, a.website)}</th><td style="--v:${a.score.toFixed(1)}">${a.score.toFixed(1)}</td><td>${commission(a.commission)}</td><td>${login(a.account_control.login_holder)}</td><td>${review(a)}</td><td>${notice(a)}</td></tr>`).join('\n')}
</tbody></table></div>`;

export const managementBody = `
<p>You can run a free page and be listed here without an agency. If you want one, compare the commission, who holds the login, and how you can leave.</p>
<p>A free subscription can still bring in money from tips, messages and paid posts. Ask which sales count towards the fee and whether you owe anything in a month with no sales.</p>
<h2>Recommended agencies</h2>
<p>We run both agencies and can earn commission if you sign with one. These are our recommendations. The scores below come from the published formula. The cards describe commission agreements. Check the separate terms if you are offered fixed weekly pay.</p>
${RECOMMENDED}
<h2>The ten highest scores</h2>
<p>Scores reflect published terms and cannot predict earnings or service quality. The comparison includes all ${agencies.length} agencies, including those with limited evidence. We could read ${research.readable_count} sites. Evidence checked ${research.checked_from === research.checked_to ? 'on' : 'from ' + longDate(research.checked_from) + ' to'} ${longDate(research.checked_to)}. ${(process.env.BUILD_DATE ?? new Date().toISOString().slice(0, 10)) > research.valid_through ? 'This snapshot is overdue for review. Treat the results as historical.' : ''}</p>
<p>Across the full dataset, Bunny Agency ranks ${bunny.rank} (${bunny.score.toFixed(1)} points) and Bambi Agency ranks ${bambi.rank} (${bambi.score.toFixed(1)} points). Equal scores share a rank. <a href="${h('how-we-verify')}#agency-scores">How the score is made</a> lists every criterion and its weight.</p>
<p>On a small screen, scroll the table sideways to compare commissions, login access and notice periods.</p>
${TABLE}
<p>“Net” starts with the amount left after the platform fee. Check which other deductions the agency makes before calculating commission. “Not published” means we could not confirm a term from the available sources. Never treat a missing fee as zero.</p>
<h2>What to ask before you sign</h2>
<ol>
<li><strong>What is my exact rate?</strong> Ask for a sample invoice showing the sales, deductions, any bonus and the final amount you keep.</li>
<li><strong>Who holds the login, the email address and the two-factor codes?</strong> It should be you.</li>
<li><strong>Where does the money go?</strong> Confirm who receives the platform payout and when the agency invoices you.</li>
<li><strong>How do I leave?</strong> Check the notice period, any exit fee and whether commission continues after you leave.</li>
<li><strong>Who owns the content?</strong> Check who can use your photos and videos once the agreement ends.</li>
</ol>
<p>Get every answer in writing. If an agency wants money before it has earned you anything, or asks for your password in a chat, say no.</p>
<h2>Is something wrong here?</h2>
<p>To <a href="${h('contact')}">report an outdated term</a>, give the agency name, the field and a link to the public source. Leave out private contracts and account details. Our <a href="${h('update-policy')}">correction policy</a> applies to every agency.</p>`;
