// Screenshots for visual review: node scripts/shots.mjs <outDir> <width>x<height>[:light][:calm] <path[#y]> ...
import { chromium } from 'playwright-core';
const [out, spec, ...targets] = process.argv.slice(2);
const [size, ...flags] = spec.split(':');
const [width, height] = size.split('x').map(Number);
const base = process.env.BASE_URL ?? 'http://localhost:4321/Ahmed-Ashraf-Portfolio/';
const browser = await chromium.launch({ channel: 'chrome' });
await Promise.all(targets.map(async (t, n) => {
  const [path, y = '0'] = t.split('@');
  const page = await browser.newPage({ viewport: { width, height }, isMobile: width < 700, hasTouch: width < 700, reducedMotion: flags.includes('calm') ? 'reduce' : 'no-preference' });
  page.on('pageerror', (e) => console.log('PAGE ERROR', t, e.message));
  page.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', t, m.text()));
  if (flags.includes('light')) await page.addInitScript(() => localStorage.setItem('aa-theme', 'light'));
  await page.goto(base + path, { waitUntil: 'load' });
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  if (y.startsWith('.') || y.startsWith('#')) {
    const [sel, off = '0'] = y.split('+');
    await page.evaluate(([s, o]) => scrollTo(0, document.querySelector(s).getBoundingClientRect().top + scrollY + Number(o)), [sel, off]);
  } else await page.evaluate((v) => scrollTo(0, v), Number(y));
  await page.waitForTimeout(y === '0' ? 4200 : 2400);
  await page.screenshot({ path: `${out}/${spec.replace(/:/g, '-')}_${n}.png` });
}));
await browser.close();
