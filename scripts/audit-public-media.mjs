import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const rows = [];
for (const path of [
  '/',
  '/about/',
  '/services/',
  '/contact/',
  '/1الشروط-والأحكام/',
  '/1سياسة-الخصوصية/',
]) {
  const page = await browser.newPage();
  try {
    await page.goto(`https://pionexs.com${path}`, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    });
    const media = await page.evaluate(() => {
      const rows = [];
      for (const image of document.images) {
        for (const url of [image.src, image.currentSrc])
          if (url) rows.push({ url, kind: 'image', alt: image.alt });
      }
      for (const element of document.querySelectorAll('*')) {
        const value = getComputedStyle(element).backgroundImage;
        for (const match of value.matchAll(/url\(["']?([^"')]+)["']?\)/g))
          rows.push({ url: match[1], kind: 'background' });
      }
      return rows.filter((row) => /^https?:/.test(row.url));
    });
    rows.push({ path, media });
    console.log(path, media.length);
  } catch (error) {
    rows.push({ path, error: String(error) });
  }
  await page.close();
}
await browser.close();
await writeFile('.discovery/phase08/public-media.json', JSON.stringify(rows, null, 2));
