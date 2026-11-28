// Draws edition.html to a 1024x1024 PNG with headless Chromium (Playwright).
// Build-time only: main.ts never runs this, it copies the checked-in edition.png.
// Usage: PLAYWRIGHT_DIR=<dir holding node_modules/playwright-core> node render.mjs [out.png]
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { statSync } from 'node:fs';

const require = createRequire(join(process.env.PLAYWRIGHT_DIR ?? process.cwd(), 'package.json'));
const { chromium } = require('playwright-core');

const out = process.argv[2] ?? new URL('./edition.png', import.meta.url).pathname;
const page_url = new URL('./edition.html', import.meta.url).href;

// CHROME may name a local Chrome or Chromium binary when Playwright's own download is missing.
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(page_url);
await page.evaluate(() => document.fonts.ready);

// Every text box must fit: report any element whose content overflows its box.
const overflow = await page.evaluate(() => [...document.querySelectorAll('.hed, .txt, .item, .why, .numbers .l')]
  .filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent.slice(0, 60)));
const cardsOver = await page.evaluate(() => [...document.querySelectorAll('.card')].filter(c => {
  // Text must end above the footer (leads) or inside the card (small cards carry no footer).
  const body = c.querySelector('.body').getBoundingClientRect(), foot = c.querySelector('.foot');
  const limit = foot ? foot.getBoundingClientRect().top - 2 : c.getBoundingClientRect().bottom - 4;
  return body.bottom > limit; }).map(c => c.querySelector('.hed').textContent));
const boxes = await page.evaluate(() => ['.also', '.check'].filter(sel => {
  const e = document.querySelector(sel); return e.scrollHeight > e.clientHeight + 1; }));
if (boxes.length) console.log('BOX OVERFLOW:', boxes);

await page.screenshot({ path: out, type: 'png' });
await browser.close();
console.log(`wrote ${out} (${statSync(out).size} bytes)`);
if (overflow.length) console.log('OVERFLOW:', overflow);
if (cardsOver.length) console.log('TEXT HITS FOOTER:', cardsOver);
if (errors.length) { console.log('PAGE ERRORS:', errors); process.exit(1); }
