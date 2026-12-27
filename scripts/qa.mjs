/**
 * End-to-end checks against a running preview (npm run build && npm run preview).
 * Covers overflow at 9 widths, accessibility in both themes, internal links,
 * search, skills, menu, theme, contact form (mocked) and reduced motion.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright-core';

const base = process.env.BASE_URL ?? 'http://localhost:4321/Ahmed-Ashraf-Portfolio/';
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const pages = ['', 'ar/', 'work/pacip/', 'work/document-intelligence/', 'work/disease-prediction/', 'work/machine-learning-lab/', 'work/arabic-reports/', '404.html'];
const sizes = [[320, 640], [360, 780], [390, 844], [430, 932], [768, 1024], [1024, 768], [1280, 720], [1440, 900], [2560, 1440]];
const problems = [];
const fail = (m) => problems.push(m);
const browser = await chromium.launch({ channel: process.env.QA_BROWSER ?? 'chrome' });

async function open(path, opts = {}) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => fail(`${path || 'home'}: script error: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !opts.expectErrors && fail(`${path || 'home'}: console: ${m.text()}`));
  await page.goto(base + path, { waitUntil: 'load' });
  return page;
}

const overflow = pages.map(async (path) => {
  const page = await open(path, { reducedMotion: 'reduce' });
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    const bad = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const clipped = (el) => { for (let p = el; p; p = p.parentElement) { const o = getComputedStyle(p); if (/clip|hidden|auto/.test(o.overflowX) && p !== document.body) return true; if (o.position === 'fixed') return true; } return false; };
      return [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.right > w + 1.5 || r.left < -1.5) && !clipped(e) && !e.closest('svg, .visually-hidden, dialog'); }).slice(0, 3).map((e) => `${e.tagName}.${e.className}`);
    });
    if (bad.length) fail(`${path || 'home'} at ${width}px overflows: ${bad}`);
  }
  await page.context().close();
});

const a11y = pages.flatMap((path) => ['dark', 'light', 'dark on a phone'].map(async (theme) => {
  const viewport = theme.includes('phone') ? { width: 390, height: 844 } : { width: 1280, height: 900 };
  const page = await open(path, { reducedMotion: 'reduce', viewport });
  if (theme === 'light') await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  await page.waitForTimeout(500);
  await page.addScriptTag({ content: axe });
  const v = await page.evaluate(() => axe.run(document, { resultTypes: ['violations'], rules: { 'target-size': { enabled: true } } }).then((r) => r.violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target} ${x.nodes[0].any[0]?.message ?? ''}`)));
  v.forEach((x) => fail(`${path || 'home'} ${theme}: ${x}`));
  await page.context().close();
}));

async function links() {
  const page = await open('');
  const seen = new Set();
  for (const path of pages) {
    await page.goto(base + path);
    for (const h of await page.$$eval('a[href]', (as) => as.map((a) => a.href))) if (h.startsWith(new URL(base).origin)) seen.add(h);
  }
  const ids = new Map();
  for (const href of seen) {
    const [url, hash] = href.split('#');
    if (!ids.has(url)) {
      const r = await fetch(url);
      if (!r.ok) fail(`broken link: ${url} (${r.status})`);
      ids.set(url, r.headers.get('content-type')?.includes('html') ? await r.text() : '');
    }
    if (hash && !ids.get(url).includes(`id="${hash}"`)) fail(`missing anchor: ${href}`);
  }
  console.log(`checked ${seen.size} internal links`);
}

async function desktop() {
  const page = await open('', { viewport: { width: 1366, height: 768 } });
  await page.fill('#q', 'flutter');
  await page.waitForFunction(() => document.querySelector('.results strong')?.textContent.includes('PACIP'), null, { timeout: 5000 }).catch(() => fail('search: flutter did not find PACIP'));
  await page.fill('#q', 'zzqx blorp');
  await page.getByText('Nothing here matches that').waitFor({ timeout: 3000 }).catch(() => fail('search: no empty state'));
  await page.getByRole('button', { name: 'RAG', exact: true }).click();
  if ((await page.inputValue('#q')) !== 'RAG') fail('search: suggestion did not fill the box');

  await page.getByRole('button', { name: 'PostgreSQL' }).click();
  if (!(await page.textContent('[data-proof]')).includes('PACIP')) fail('skills: PostgreSQL shows no PACIP');
  if (!(await page.locator('.wires path').count())) fail('skills: no wires drawn');
  await page.getByRole('button', { name: 'Docker' }).click();
  if (!(await page.textContent('[data-proof]')).includes('On my CV')) fail('skills: no message without evidence');

  await page.getByRole('button', { name: /dark and light/ }).click();
  await page.waitForTimeout(600);
  await page.reload();
  if ((await page.getAttribute('html', 'data-theme')) !== 'light') fail('theme is not remembered');
  await page.evaluate(() => { const b = document.querySelector('[data-theme-toggle]'); b.click(); b.click(); });
  await page.waitForTimeout(700);
  if ((await page.getAttribute('html', 'data-theme')) !== 'light') fail('theme: two quick presses did not return to the start');
  await page.click('[data-theme-toggle]');
  await page.waitForTimeout(700);
  if ((await page.getAttribute('html', 'data-theme')) !== 'dark') fail('theme does not switch back to dark');

  // The contact form, with EmailJS mocked so that nothing is sent.
  let status = 200, sent;
  await page.route('https://api.emailjs.com/**', (r) => { sent = r.request().postDataJSON(); return r.fulfill({ status, body: 'OK' }); });
  const fill = async () => { for (const [n, v] of Object.entries({ first_name: 'Test', last_name: 'Visitor', email: 'test@example.com', subject: 'Hello', message: 'A test' })) await page.fill(`[name=${n}]`, v); };
  await page.getByRole('button', { name: 'Send message' }).click();
  if (sent) fail('contact: empty form was sent');
  await fill();
  await page.getByRole('button', { name: 'Send message' }).click();
  await page.getByText('Your message was sent').waitFor({ timeout: 4000 }).catch(() => fail('contact: no success message'));
  if (sent?.template_params?.email !== 'test@example.com' || 'website' in (sent?.template_params ?? {})) fail('contact: wrong payload');
  await page.context().close();

  const down = await open('', { expectErrors: true });
  await down.route('https://api.emailjs.com/**', (r) => r.fulfill({ status: 500, body: '' }));
  for (const [n, v] of Object.entries({ first_name: 'T', last_name: 'V', email: 't@example.com', subject: 'S', message: 'M' })) await down.fill(`[name=${n}]`, v);
  await down.getByRole('button', { name: 'Send message' }).click();
  await down.getByText('wasn’t sent').waitFor({ timeout: 4000 }).catch(() => fail('contact: no error message'));
  if ((await down.inputValue('[name=message]')) !== 'M') fail('contact: a failed send lost the message');
}

async function mobile() {
  const page = await open('', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await page.getByRole('button', { name: 'Menu' }).tap();
  await page.waitForTimeout(600);
  await page.locator('dialog').getByRole('link', { name: 'Skills' }).tap();
  await page.waitForTimeout(1500);
  if (await page.locator('dialog[open]').count()) fail('menu did not close');
  const top = await page.evaluate(() => document.querySelector('#skills').getBoundingClientRect().top);
  if (Math.abs(top) > 200) fail(`menu link landed ${Math.round(top)}px away`);
  const small = await page.$$eval('main a, main button, header a, header button', (els) => els.filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height < 24; }).map((e) => e.textContent.trim().slice(0, 30)));
  if (small.length) fail(`touch targets under 24px: ${small}`);
}

async function calm() {
  const page = await open('', { reducedMotion: 'reduce' });
  if (await page.locator('.scene.live').count()) fail('reduced motion: scroll scene is still active');
  if (!(await page.locator('[data-card]').isVisible())) fail('reduced motion: finished diagram is not shown');
}

async function noScript() {
  const page = await open('', { javaScriptEnabled: false });
  const text = await page.textContent('main');
  for (const t of ['AI Document Intelligence Platform', 'Technology Innovations', 'Verified price']) if (!text.includes(t)) fail(`without JavaScript: missing "${t}"`);
}

const jobs = { overflow: () => Promise.all(overflow), a11y: () => Promise.all(a11y), links, desktop, mobile, calm, noScript };
await Promise.all(Object.entries(jobs).map(([n, f]) => f().catch((e) => fail(`${n}: ${e.message.split('\n')[0]}`))));
await browser.close();
console.log(problems.length ? `${problems.length} problems\n- ${[...new Set(problems)].join('\n- ')}` : 'All checks passed');
process.exit(problems.length ? 1 : 0);
