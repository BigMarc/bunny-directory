// Looks at the built site (dist/) in a real browser: screenshots of every page type, overflow, console errors,
// accessibility and the 18+ question. `node scripts/check-site.mjs lighthouse` measures four pages instead.
// Build first: FIXTURES=1 node scripts/build-site.mjs. EMPTY=1 shoots only the pages that change without creators.
// Playwright, axe and Lighthouse come from the neighbouring site, so this repo needs no browser tools of its own;
// TOOLS points somewhere else.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { promisify } from 'node:util';
import { gzipSync } from 'node:zlib';

const tools = createRequire(resolve(process.env.TOOLS ?? '../checkmygirls.com', 'package.json'));
const { chromium } = tools('playwright-core');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.avif': 'image/avif', '.webp': 'image/webp' };

const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  // Like railway/Caddyfile.single: images from their own folder, folders answer with index.html.
  const roots = path.startsWith('/img/') ? [join('data/images', path.slice(5)), join('packages/core/fixtures/images', path.slice(5))] : [join('dist', path, path.endsWith('/') ? 'index.html' : '')];
  const file = roots.find((f) => existsSync(f) && statSync(f).isFile());
  const type = TYPES[extname(file ?? '404.html')] ?? 'application/octet-stream';
  const body = readFileSync(file ?? 'dist/404.html');
  const text = /text|xml/.test(type);
  res.writeHead(file ? 200 : 404, { 'Content-Type': type, 'X-Robots-Tag': process.env.X_ROBOTS_TAG ?? 'noindex, nofollow', ...(text ? { 'Content-Encoding': 'gzip' } : { 'Cache-Control': 'max-age=31536000' }) });
  res.end(text ? gzipSync(body) : body);
});
await new Promise((done) => server.listen(4321, '127.0.0.1', done)); // the port the local build uses for its own links
const base = 'http://localhost:4321';
const first = (dir) => readdirSync(join('dist', dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `/${dir}/${d.name}/`);
const profiles = existsSync('dist/creators') ? first('creators').filter((p) => p !== '/creators/management/') : [];
const withPhoto = profiles.find((p) => /<picture/.test(readFileSync(join('dist', p, 'index.html'), 'utf8').split('class="grid')[0]));
const withoutPhoto = profiles.find((p) => p !== withPhoto && /class="ph/.test(readFileSync(join('dist', p, 'index.html'), 'utf8').split('class="grid')[0]));

const PAGES = {
  home: '/', 'free-onlyfans': '/free-onlyfans/', 'free-trials': '/free-trials/', new: '/new/', best: '/best/',
  ...(process.env.EMPTY ? {} : {
    city: first('city')[0], category: first('category')[0], profile: withPhoto, 'profile-no-photo': withoutPhoto,
    'safety-for-fans': '/safety-for-fans/', creators: '/creators/', 'creators-management': '/creators/management/', about: '/about/', 'how-we-verify': '/how-we-verify/', facts: '/facts/',
    magazine: '/magazine/', article: '/magazine/is-onlyfans-anonymous-billing-privacy/', 'article-search': '/magazine/onlyfans-search-not-working/',
    contact: '/contact/', removal: '/removal/', dmca: '/dmca/', privacy: '/privacy/', cookies: '/cookies/', terms: '/terms/', 'update-policy': '/update-policy/', 'not-found': '/does-not-exist/',
  }),
};
const problems = [];

async function shots() {
  mkdirSync('screenshots', { recursive: true });
  const browser = await chromium.launch();
  const axe = readFileSync(tools.resolve('axe-core/axe.min.js'), 'utf8');
  try {
    await Promise.all([[375, 'light'], [1280, 'dark']].map(async ([width, colorScheme]) => {
      const context = await browser.newContext({ viewport: { width, height: width === 375 ? 812 : 900 }, colorScheme });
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
        await page.screenshot({ path: `screenshots/${process.env.EMPTY ? 'empty-' : ''}${name}-${width}.png`, fullPage });
      };

      // The 18+ question: covers the page, survives Escape, goes away on yes and stays away on the next page.
      at = 'age-question';
      await page.goto(base, { waitUntil: 'networkidle' });
      if (!(await page.locator('#age').isVisible())) say('the question is not shown');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(100);
      if (!(await page.locator('#age').isVisible())) say('Escape closes the question');
      if (!process.env.EMPTY) await check('age-question', false);
      await page.locator('#age button').click();
      if (await page.locator('#age').isVisible()) say('the question stays after yes');
      for (const [name, path] of Object.entries(PAGES)) {
        at = name;
        await page.goto(base + path, { waitUntil: 'networkidle' });
        if (await page.locator('#age').isVisible().catch(() => false)) say('asked again');
        await check(name);
      }
    }));
  } finally {
    await browser.close();
  }
}

async function lighthouse() {
  const run = promisify(execFile);
  const cli = join(dirname(tools.resolve('lighthouse/package.json')), 'cli/index.js');
  for (const path of ['/', PAGES['free-onlyfans'], PAGES.profile, PAGES.article]) {
    const args = [cli, base + path, '--quiet', '--output=json', '--chrome-flags=--headless=new', ...(process.env.SKIP ? [`--skip-audits=${process.env.SKIP}`] : [])];
    const { stdout } = await run('node', args, { env: { ...process.env, CHROME_PATH: chromium.executablePath() }, maxBuffer: 1e8 });
    const { categories, audits } = JSON.parse(stdout);
    const low = Object.values(categories).flatMap((c) => c.auditRefs.filter(({ id, weight }) => weight && audits[id].score !== null && audits[id].score < 0.9).map(({ id }) => id));
    const scores = Object.values(categories).map((c) => `${c.title} ${Math.round(c.score * 100)}`);
    if (Object.entries(categories).some(([id, c]) => c.score < 0.95 && !(id === 'seo' && low.join() === 'is-crawlable'))) problems.push(`${path}: below 95`);
    console.log(`${path} ${scores.join(', ')} | LCP ${audits['largest-contentful-paint'].displayValue}, CLS ${audits['cumulative-layout-shift'].displayValue}, TBT ${audits['total-blocking-time'].displayValue}${low.length ? ` | below 90: ${low.join(', ')}` : ''}`);
  }
}

try {
  await (process.argv[2] === 'lighthouse' ? lighthouse() : shots());
} finally {
  server.close();
  server.closeAllConnections();
}
console.log(problems.length ? problems.join('\n') : 'no problems found');
process.exitCode = problems.length ? 1 : 0;
