import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const label = process.env.REVIEW_PASS ?? 'concept-a';
const dir = `artifacts/phase07b/${label}`;
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const observations = [];
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://127.0.0.1:3100');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.home-journey')).toHaveAttribute('data-journey', /desktop|mobile/);
  await expect(page.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /ready|unavailable/,
    { timeout: 25000 },
  );
  for (const id of ['introduction', 'about', 'approach', 'practice', 'process', 'contact']) {
    await page.evaluate((id) => {
      const el = document.querySelector(
        id === 'introduction' ? '.hero-opening' : `#${id} .chapter-copy`,
      );
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' });
    }, id);
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `${dir}/${width}-${id}.png` });
    observations.push({
      width,
      id,
      stage: await page.locator('.journey-layer').boundingBox(),
      errors: [...errors],
    });
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${dir}/${width}-full.png`, fullPage: true });
  await page.close();
}
await writeFile(`${dir}/observations.json`, JSON.stringify(observations, null, 2));
await browser.close();
