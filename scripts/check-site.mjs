// Looks at the built site (dist/) in a real browser: screenshots of every page type, overflow, console errors,
// accessibility and the 18+ question. `node scripts/check-site.mjs lighthouse` measures six pages instead.
// Append --repeat for three fresh Lighthouse runs on each of ten templates, including the largest list.
// Use `node scripts/check-site.mjs crawl` to reconcile a fixture build with its source and HTTP responses.
// Build first: FIXTURES=1 node scripts/build-site.mjs. EMPTY=1 shoots only the pages that change without creators.
// Playwright, axe and Lighthouse come from the neighbouring site, so this repo needs no browser tools of its own;
// TOOLS points somewhere else.
import { execFile } from 'node:child_process';
import { extractPage } from '../packages/core/gates/extract.ts';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { promisify } from 'node:util';
import { gzipSync } from 'node:zlib';

const tools = createRequire(resolve(process.env.TOOLS ?? '../checkmygirls.com', 'package.json'));
const { chromium } = tools('playwright-core');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.avif': 'image/avif', '.webp': 'image/webp' };

// Model only the explicit moves and tombstones from the single-service configuration.
const rules = readFileSync('railway/Caddyfile.single', 'utf8');
const redirects = new Map();
for (const [, name, paths] of rules.matchAll(/@(\w+) path (.+)/g)) {
  const to = rules.match(new RegExp(`redir @${name} (\\S+) 301`))?.[1];
  if (to) for (const from of paths.split(' ')) redirects.set(from, to);
}
const gone = /@es path \/es \/es\/\*[\s\S]*?handle @es \{\s*respond "Gone" 410/.test(rules);
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const path = normalize(decodeURIComponent(url.pathname));
  res.setHeader('X-Robots-Tag', process.env.X_ROBOTS_TAG ?? 'all');
  if (redirects.has(path)) return res.writeHead(301, { Location: redirects.get(path) }).end();
  if (gone && /^\/es(?:\/|$)/.test(path)) return res.writeHead(410).end();
  if (!path.endsWith('/') && existsSync(join('dist', path, 'index.html'))) {
    return res.writeHead(301, { Location: url.pathname + '/' + url.search }).end();
  }
  const candidate = join('dist', path, path.endsWith('/') ? 'index.html' : '');
  const file = existsSync(candidate) && statSync(candidate).isFile() ? candidate : undefined;
  const type = TYPES[extname(file ?? '404.html')] ?? 'application/octet-stream';
  const body = readFileSync(file ?? 'dist/404.html');
  const text = /text|xml/.test(type);
  res.writeHead(file ? 200 : 404, { 'Content-Type': type, ...(text ? { 'Content-Encoding': 'gzip' } : { 'Cache-Control': 'max-age=31536000' }) });
  res.end(text ? gzipSync(body) : body);
});
await new Promise((done) => server.listen(4321, '127.0.0.1', done)); // the port the local build uses for its own links
const base = 'http://localhost:4321';
const first = (dir) => !existsSync(join('dist', dir)) ? [] : readdirSync(join('dist', dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `/${dir}/${d.name}/`);
const profiles = existsSync('dist/creators') ? first('creators').filter((p) => p !== '/creators/management/') : [];
const withPhoto = profiles.find((p) => /<picture/.test(readFileSync(join('dist', p, 'index.html'), 'utf8').split('class="grid')[0]));
const withoutPhoto = profiles.find((p) => p !== withPhoto && /class="ph/.test(readFileSync(join('dist', p, 'index.html'), 'utf8').split('class="grid')[0]));

const PAGES = {
  home: '/', software: '/software/', 'free-onlyfans': '/free-onlyfans/', 'free-trials': '/free-trials/', new: '/new/', best: '/best/',
  ...(process.env.EMPTY ? {} : {
    city: first('city')[0], category: first('category')[0], profile: withPhoto, 'profile-no-photo': withoutPhoto,
    'safety-for-fans': '/safety-for-fans/', creators: '/creators/', 'creators-management': '/creators/management/', about: '/about/', 'how-we-verify': '/how-we-verify/', facts: '/facts/',
    magazine: '/magazine/', article: '/magazine/is-onlyfans-anonymous-billing-privacy/', 'article-search': '/magazine/onlyfans-search-not-working/',
    contact: '/contact/', removal: '/removal/', dmca: '/dmca/', privacy: '/privacy/', cookies: '/cookies/', terms: '/terms/', 'update-policy': '/update-policy/', 'not-found': '/does-not-exist/',
  }),
};
const problems = [];

async function shots() {
  // Check the decision and its supporting evidence in the HTML even when the roster is empty.
  for (const [slug, answer, source] of [
    ['', 'posts and messages can cost extra', 'https://onlyfans.com/terms'],
    ['free-onlyfans', 'If it covers both, you save $2', 'https://onlyfans.com/terms'],
    ['free-trials', 'Sub Expire Date', 'https://help.fansly.com/en/articles/12314322-managing-subscriptions'],
    ['free-trials', 'If you see only a paid button, stop', 'https://help.fanvue.com/en/articles/7860789-how-do-i-create-a-free-trial-link'],
    ['safety-for-fans', 'Open the platform yourself', 'https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams'],
    ['software', 'difference of $1.98', 'https://link.me/'],
    ['creators/management', 'who holds the login', '/how-we-verify/#agency-scores'],
  ]) {
    const file = join(slug, 'index.html');
    const page = extractPage(readFileSync(join('dist', file), 'utf8'), file, base);
    if (!page.bodyText.includes(answer) || !page.links.includes(source)) problems.push(`/${slug} missing answer or supporting link for “${answer}”`);
  }
  const folder = process.env.SHOTS_DIR ?? 'screenshots';
  mkdirSync(folder, { recursive: true });
  const browser = await chromium.launch();
  const localOnly = (r) => r.request().method() === 'GET' && new URL(r.request().url()).origin === base ? r.continue() : r.abort();
  const onScreen = (target) => target.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return rect.top < innerHeight && rect.bottom > 0;
  });
  const axe = readFileSync(tools.resolve('axe-core/axe.min.js'), 'utf8');
  try {
    await Promise.all([[375, 'light'], [1280, 'dark']].map(async ([width, colorScheme]) => {
      const context = await browser.newContext({ viewport: { width, height: width === 375 ? 812 : 900 }, colorScheme, reducedMotion: 'reduce', hasTouch: width === 375 });
      await context.route('**/*', localOnly);
      const page = await context.newPage();
      let at = '';
      const say = (m) => problems.push(`${at} ${width}: ${m}`);
      page.on('console', (m) => m.type() === 'error' && at !== 'not-found' && say(m.text()));
      page.on('pageerror', (e) => say(e.message));
      const check = async (name, fullPage = true) => {
        const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (over > 0) say(`${over}px too wide`);
        await page.evaluate(axe);
        for (const v of (await page.evaluate(() => axe.run())).violations) say(`axe ${v.id} (${v.nodes.length}): ${v.nodes[0].html.slice(0, 160)}`);
        await page.addStyleTag({ content: '* { content-visibility: visible !important }' });
        await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: `${folder}/${process.env.EMPTY ? 'empty-' : ''}${name}-${width}.png`, fullPage });
      };

      // The 18+ question: covers the page, survives Escape, goes away on yes and stays away on the next page.
      at = 'age-question';
      await page.goto(base, { waitUntil: 'networkidle' });
      if (!(await page.locator('#age').isVisible())) say('the question is not shown');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(100);
      if (!(await page.locator('#age').isVisible())) say('Escape closes the question');
      if (!(await page.locator('#age a:focus-visible').count())) say('Escape moved focus away from Leave');
      if (!process.env.EMPTY) await check('age-question', false);
      await page.locator('#age button').click();
      if (await page.locator('#age').isVisible()) say('the question stays after yes');
      // Follow the public help path without sending a report or visiting an external account.
      const follow = async (path) => {
        const link = page.locator(`main a[href="${path}"]:visible`).first();
        const target = new URL(path, page.url());
        if (width === 375) await link.tap();
        else await link.click();
        await page.waitForURL(target.href);
        if (target.hash && !(await onScreen(page.locator(target.hash)))) say('answer outside viewport');
      };
      at = 'offer checks';
      for (const path of ['/free-onlyfans/', '/free-trials/#check-offer', '#renewal', '/safety-for-fans/#check-link', '/contact/', '/removal/']) await follow(path);
      if (!process.env.CONTACT_EMAIL && await page.locator('a[href^="mailto:"]').count()) say('unexpected contact link');

      if (profiles.length) {
        at = 'entry navigation';
        await page.goto(base + '/new/');
        const detail = await page.locator('#listings li.card > a').first().getAttribute('href');
        await follow(detail);
        await follow('/new/#listings');
      }

      at = 'software filters';
      await page.goto(base + '/creators/');
      await follow('/software/');
      const example = page.locator('main details').first();
      await example.locator('summary').click();
      if (!(await example.innerText()).includes('$19.98')) say('paid-month comparison unavailable');
      const tools = page.locator('software-directory');
      const visible = tools.locator('tbody tr:visible');
      const count = await visible.count();
      const schema = tools.locator('script[type="application/ld+json"]');
      await tools.locator('[name=shortlist]').check();
      if (await visible.count() !== 3 || await schema.count()) say('shortlist');
      await tools.locator('[name=category]').selectOption('link_in_bio');
      await tools.locator('[name=q]').fill('GetAllMyLinks');
      if (await visible.count() !== 1 || !(await visible.first().innerText()).includes('14-day trial')) say('search or trial unit');
      await tools.locator('[name=platform]').selectOption('onlyfans');
      await page.reload({ waitUntil: 'networkidle' });
      if (await schema.count() || await visible.count() || !(await tools.locator('output + p').isVisible()) || await tools.locator('table').isVisible()) say('empty results after reload');
      if (await page.locator('link[rel=canonical]').getAttribute('href') !== base + '/software/') say('filter canonical');
      const reset = tools.locator('.sd-controls button');
      await reset.click();
      const last = await visible.last().locator('th').innerText();
      await tools.locator('[name=sort]').selectOption('desc');
      if (await schema.count() || await visible.first().locator('th').innerText() !== last) say('sort');
      await reset.click();
      if (await schema.count() !== 1 || await visible.count() !== count || page.url() !== base + '/software/' || !(await tools.locator('[name=q]:focus').count())) say('reset');

      await follow('#tools');
      await page.keyboard.press('Tab');
      if (!(await tools.locator('[name=q]:focus-visible').count())) say('comparison jump skipped search');

      for (const [name, path] of Object.entries(PAGES)) {
        if (!path) continue;
        at = name;
        const response = await page.goto(base + path, { waitUntil: 'networkidle' });
        if (response.status() !== (name === 'not-found' ? 404 : 200)) say('unexpected HTTP status');
        if (await page.locator('#age').isVisible().catch(() => false)) say('asked again');
        if (name === 'free-onlyfans') {
          const costs = page.locator('table.costs');
          if (await costs.locator('tbody th[scope="row"]').count() !== 3 || await costs.evaluate((t) => t.offsetWidth > t.parentElement.clientWidth)) say('cost table');
        }
        if (name === 'creators-management') {
          const order = await page.locator('main h2, main .featured h3, main table caption').allTextContents();
          if (order.slice(0, 3).join('|') !== 'Recommended agencies|Bunny Agency|Bambi Agency' || await page.locator('table.agencies tbody tr').count() !== 10) say('recommendation order or result count');
        }
        await check(name);
        if (name === 'not-found') await follow('/removal/');
      }

      at = 'return to trial terms';
      // A clock change must not count as consent. Check the real keyboard path after a fresh prompt.
      await page.evaluate(() => localStorage.setItem('age18', String(Date.now() + 86400000)));
      await page.goto(base + '/free-onlyfans/');
      if (!(await page.locator('#age button:focus').count())) return say('future age timestamp accepted');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      if (!(await page.locator('.skip:focus-visible').count())) return say('skip link unreachable');
      await page.keyboard.press('Enter');
      for (const href of ['/free-trials/#check-offer', '#renewal']) {
        const link = page.locator(`main a[href="${href}"]:focus-visible`);
        for (let i = 0; i < 10 && !(await link.count()); i++) await page.keyboard.press('Tab');
        if (!(await link.count())) return say('offer link unreachable');
        const target = new URL(href, page.url());
        await page.keyboard.press('Enter');
        await page.waitForURL(target.href);
        if (!(await onScreen(page.locator(target.hash)))) say('offer heading outside viewport');
      }
      if (await page.locator('#check-offer ol > li').count() !== 5 || !(await page.locator('#renewal p:first-child a[href="https://onlyfans.com/terms"]').count())) say('missing checks or cancellation source');
    }));
    const plain = await browser.newPage({ javaScriptEnabled: false, reducedMotion: 'reduce', viewport: { width: 375, height: 812 } });
    await plain.route('**/*', localOnly);
    await plain.goto(base + '/free-trials/#check-offer');
    for (let i = 0; i < 5; i++) {
      await plain.keyboard.press('Tab');
      if (await plain.evaluate(() => document.activeElement !== document.body && !document.activeElement.closest('#age'))) problems.push('no-script focus left the age dialog');
    }
    await plain.locator('#age button').click();
    if (!(await onScreen(plain.locator('#check-offer')))) problems.push('no-script checklist');
    await plain.goto(base + '/software/?q=none#tools');
    await plain.locator('#age button').click();
    if (!(await onScreen(plain.locator('noscript p')))) problems.push('missing no-script search instructions');
    if (await plain.locator('#age').isVisible() || await plain.locator('.sd-controls').isVisible() || !(await plain.locator('tbody tr:visible').count())) problems.push('no-script directory');
  } finally {
    await browser.close();
  }
}

async function lighthouse() {
  const run = promisify(execFile);
  const cli = join(dirname(tools.resolve('lighthouse/package.json')), 'cli/index.js');
  const repeat = process.argv.includes('--repeat');
  const pages = repeat
    ? ['home', 'new', 'free-onlyfans', 'free-trials', 'profile', 'magazine', 'article', 'safety-for-fans', 'creators-management', 'software']
    : ['home', 'free-onlyfans', 'free-trials', 'profile', 'article', 'software'];
  for (const name of pages) for (let runNumber = 1; runNumber <= (repeat ? 3 : 1); runNumber++) {
    const path = PAGES[name];
    const args = [cli, base + path, '--quiet', '--output=json', '--chrome-flags=--headless=new --disable-background-networking --host-resolver-rules="MAP * ~NOTFOUND, EXCLUDE localhost"', ...(process.env.SKIP ? [`--skip-audits=${process.env.SKIP}`] : [])];
    const { stdout } = await run('node', args, { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, maxBuffer: 1e8 });
    const { categories, audits } = JSON.parse(stdout);
    const low = Object.values(categories).flatMap((c) => c.auditRefs.filter(({ id, weight }) => weight && audits[id].score !== null && audits[id].score < 0.9).map(({ id }) => id));
    const scores = Object.values(categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`);
    if (Object.entries(categories).some(([id, c]) => c.score < 0.95 && !(id === 'seo' && low.join() === 'is-crawlable'))) problems.push(`${name}: below 95`);
    if (repeat) {
      const requests = audits['network-requests'].details.items;
      const bytes = (type) => requests.filter((r) => r.resourceType === type).reduce((n, r) => n + r.transferSize, 0);
      const element = audits['lcp-breakdown-insight'].details.items.find((i) => i.type === 'node')?.selector;
      console.log({ name, runNumber, element, longTasks: audits['long-tasks'].details.items.length,
        requests: requests.length, html: bytes('Document'), css: bytes('Stylesheet'), js: bytes('Script'), images: bytes('Image') });
    }
    console.log(`${name} ${scores.join(', ')} | LCP ${Math.round(audits['largest-contentful-paint'].numericValue)} ms, CLS ${audits['cumulative-layout-shift'].displayValue}, TBT ${audits['total-blocking-time'].displayValue}${low.length ? ` | below 90: ${low.join(', ')}` : ''}`);
  }
}

try {
  if (process.argv[2] === 'crawl') {
    const { crawl } = await import('./crawl.mjs');
    await crawl(base, chromium, redirects);
  } else await (process.argv[2] === 'lighthouse' ? lighthouse() : shots());
} finally {
  server.close();
  server.closeAllConnections();
}
console.log(problems.length ? problems.join('\n') : 'no problems found');
process.exitCode = problems.length ? 1 : 0;
