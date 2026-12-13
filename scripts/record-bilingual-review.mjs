import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile, rename } from 'node:fs/promises';
import { reviewRoot, origin, languages, reviewPages } from './final-review-config.mjs';
const directory = `${reviewRoot}/recordings`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const manifest = [];
for (const locale of languages)
  for (const mobile of [false, true]) {
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 };
    const context = await browser.newContext({
      viewport,
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: 1,
      recordVideo: { dir: `${directory}/raw`, size: viewport },
    });
    const page = await context.newPage();
    const path = locale === 'ar' ? '/' : '/en/';
    await page.goto(origin + path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
    await page.waitForTimeout(1800);
    const height = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    // Real wheel input preserves native scrolling; the mobile viewport/touch capacity is emulated.
    const steps = mobile ? 30 : 34,
      delta = height / steps;
    for (let i = 0; i < steps; i++) {
      await page.mouse.wheel(0, delta);
      await page.waitForTimeout(320);
      if (i % 6 === 5) await page.waitForTimeout(1500);
    }
    await page.waitForTimeout(1800);
    await page.mouse.wheel(0, -height * 0.65);
    await page.waitForTimeout(250);
    await page.mouse.wheel(0, height * 0.25);
    await page.waitForTimeout(220);
    await page.mouse.wheel(0, -height * 0.4);
    await page.waitForTimeout(2000);
    await page.mouse.wheel(0, -height);
    await page.waitForTimeout(1800);
    const video = page.video();
    await context.close();
    const source = await video.path();
    const name = `${locale}-${mobile ? 'mobile' : 'desktop'}-journey.webm`;
    await rename(source, `${directory}/${name}`);
    manifest.push({
      name,
      locale,
      kind: 'journey',
      viewport,
      method:
        'Recorded real Chromium browsing, native wheel input, normal/fast/reverse/interrupted scroll; mobile viewport/touch capability emulation, not a physical phone',
    });
  }
for (const locale of languages)
  for (const mobile of [false, true]) {
    const viewport = mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 };
    const context = await browser.newContext({
      viewport,
      recordVideo: { dir: `${directory}/raw`, size: viewport },
    });
    const page = await context.newPage();
    for (const entry of reviewPages) {
      await page.goto(origin + entry[locale]);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1800);
      await page.mouse.wheel(0, 600);
      await page.waitForTimeout(1600);
    }
    await page.goto(origin + (locale === 'ar' ? '/services/' : '/en/services/'));
    if (mobile) {
      await page.locator('.mobile-menu summary').click();
      await page.waitForTimeout(700);
    }
    await page
      .locator(
        mobile ? '.mobile-menu-panel .language-switch a' : '.header-language .language-switch a',
      )
      .click();
    await page.waitForTimeout(1800);
    const video = page.video();
    await context.close();
    const source = await video.path();
    const name = `${locale}-${mobile ? 'mobile' : 'desktop'}-pages-and-language.webm`;
    await rename(source, `${directory}/${name}`);
    manifest.push({
      name,
      locale,
      kind: 'pages-and-language',
      viewport,
      method: `Six real localized pages, scroll, ${mobile ? 'native mobile menu' : 'desktop language navigation'} and equivalent-page language switch`,
    });
  }
await browser.close();
await writeFile(`${directory}/manifest.json`, JSON.stringify(manifest, null, 2));
console.log({ recordings: manifest.length });
