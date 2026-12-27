// Draws public/og.png and public/apple-touch-icon.png from the live home page's styles.
// Run after changing the name, title or colours: npm run preview, then node scripts/og.mjs
import { chromium } from 'playwright-core';
const base = process.env.BASE_URL ?? 'http://localhost:4321/Ahmed-Ashraf-Portfolio/';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto(base, { waitUntil: 'load' });
await p.addStyleTag({ content: `
  .head, .cta, .social, .lead, form, .chips, .results, .how { display: none !important; }
  .hero { padding: 0 !important; height: 630px; }
  .hero .grid { grid-template-columns: 1.35fr 1fr !important; min-height: 630px !important; padding: 0 70px !important; }
  .hero h1 { font-size: 158px !important; } .hero .role { font-size: 37px !important; white-space: nowrap; }
  .hero .slot { height: 520px !important; }` });
await p.waitForTimeout(5200);
await p.screenshot({ path: 'public/og.png' });
const q = await b.newPage({ viewport: { width: 180, height: 180 } });
await q.goto(base + 'favicon.svg');
await q.evaluate(() => { const s = document.documentElement; s.setAttribute('width', '180'); s.setAttribute('height', '180'); s.querySelector('rect').setAttribute('rx', '0'); });
await q.screenshot({ path: 'public/apple-touch-icon.png' });
await b.close();
