import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import {
  reviewRoot,
  origin,
  languages,
  reviewWidths,
  reviewPages,
} from './final-review-config.mjs';
const directory = `${reviewRoot}/final`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const scope = process.env.CAPTURE_PAGES?.split(',');
const prior = scope ? JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8')) : undefined;
const manifest = prior ? prior.screenshots.filter((m) => !scope.includes(m.page)) : [];
const errors = [];
async function ready(page) {
  await page.evaluate(() => document.fonts.ready);
  const stage = page.locator('.brand-presentation').first();
  if (await stage.count()) {
    const r = await stage.boundingBox();
    if (r && r.y < page.viewportSize().height && r.y + r.height > 0)
      await expect(stage).toHaveAttribute('data-scene', /ready|unavailable/, { timeout: 25000 });
  }
  await page.waitForTimeout(350);
}
async function shot(page, name, detail) {
  await page.screenshot({ path: `${directory}/${name}.png` });
  manifest.push({
    name: `${name}.png`,
    ...detail,
    viewport: page.viewportSize(),
    overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
  });
}
for (const locale of languages)
  for (const entry of reviewPages.filter((entry) => !scope || scope.includes(entry.id))) {
    const page = await browser.newPage();
    page.on('pageerror', (e) => errors.push({ locale, page: entry.id, message: e.message }));
    for (const [width, height] of reviewWidths) {
      await page.setViewportSize({ width, height });
      const response = await page.goto(origin + entry[locale]);
      expect(response.status()).toBe(200);
      await ready(page);
      await shot(page, `${locale}-${entry.id}-${width}`, {
        locale,
        page: entry.id,
        kind: 'opening',
      });
    }
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
      await page.goto(origin + entry[locale]);
      await ready(page);
      for (const id of entry.sections) {
        const section = page.locator(`#${id}`);
        if (!(await section.count())) continue;
        await section.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await page.waitForTimeout(entry.id === 'home' ? 1700 : 400);
        await shot(page, `${locale}-${entry.id}-${id}-${width}`, {
          locale,
          page: entry.id,
          kind: 'section',
          section: id,
        });
      }
    }
    await page.close();
  }
for (const locale of !scope || scope.includes('home') ? languages : []) {
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    const p = await browser.newPage({ viewport: { width, height } });
    await p.goto(origin + (locale === 'ar' ? '/' : '/en/'));
    await ready(p);
    await p.locator('.mobile-menu summary').click();
    await p.waitForTimeout(500);
    await shot(p, `${locale}-menu-${width}`, { locale, page: 'home', kind: 'menu' });
    await p.close();
  }
  for (const fallback of ['no-javascript', 'reduced-motion', 'no-webgl']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      javaScriptEnabled: fallback !== 'no-javascript',
      reducedMotion: fallback === 'reduced-motion' ? 'reduce' : 'no-preference',
    });
    const p = await context.newPage();
    if (fallback === 'no-webgl')
      await p.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (...args) {
          if (String(args[0]).startsWith('webgl')) return null;
          return original.apply(this, args);
        };
      });
    await p.goto(origin + (locale === 'ar' ? '/' : '/en/'));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1700);
    await shot(p, `${locale}-${fallback}`, { locale, page: 'home', kind: 'fallback', fallback });
    await context.close();
  }
}
await browser.close();
await writeFile(
  `${directory}/manifest.json`,
  JSON.stringify(
    { browser: 'Installed Chrome', screenshots: manifest, pageErrors: errors },
    null,
    2,
  ),
);
if (errors.length || manifest.some((m) => m.overflow))
  throw Error(JSON.stringify({ errors, overflow: manifest.filter((m) => m.overflow) }));
console.log({ screenshots: manifest.length, pageErrors: errors.length });
