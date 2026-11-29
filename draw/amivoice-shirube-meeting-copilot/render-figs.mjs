// figs.html の各 <svg> を PNG にする。引数で図の ID を絞れる。
import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';

const outDir = process.argv[2];
const only = process.argv.slice(3);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1240, height: 1000 }, deviceScaleFactor: 1.5 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file:///' + path.resolve('figs.html').replace(/\\/g, '/'));
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
const loaded = await page.evaluate(() => document.fonts.check('28px "Klee One"'));
const ids = await page.evaluate(() => [...document.querySelectorAll('svg')].map((s) => s.id));
for (const id of ids) {
  if (only.length && !only.includes(id)) continue;
  await page.locator(`#${id}`).screenshot({ path: path.join(outDir, `${id}.png`) });
  console.log('rendered', id);
}
console.log('Klee One loaded:', loaded, errors.length ? errors : '');
await browser.close();
