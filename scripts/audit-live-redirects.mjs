import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
const rows = [];
for (const url of [
  'http://pionexs.com/',
  'http://www.pionexs.com/',
  'https://www.pionexs.com/',
  'https://pionexs.com/about',
  'https://pionexs.com/services',
  'https://pionexs.com/contact',
  'https://pionexs.com/wp-sitemap.xml',
  'https://pionexs.com/sitemap_index.xml',
  'https://pionexs.com/page-sitemap.xml',
]) {
  try {
    const final = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    const chain = [];
    let request = final.request();
    while (request) {
      const response = await request.response();
      chain.unshift({
        url: request.url(),
        status: response?.status(),
        location: (await response?.allHeaders())?.location,
      });
      request = request.redirectedFrom();
    }
    rows.push({ url, chain });
    console.log(
      url,
      chain.map((r) => r.status),
    );
  } catch (error) {
    rows.push({ url, error: String(error) });
  }
}
await browser.close();
await writeFile('artifacts/phase08/live-redirects.json', JSON.stringify(rows, null, 2));
