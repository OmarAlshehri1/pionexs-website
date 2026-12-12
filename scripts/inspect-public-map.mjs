import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
try {
  const response = await page.goto('https://maps.app.goo.gl/paT2rMYyYnFp9enp6', {
    waitUntil: 'domcontentloaded',
    timeout: 45000,
  });
  await page.waitForTimeout(3000);
  const result = await page.evaluate(() => ({
    title: document.title,
    headings: [...document.querySelectorAll('h1')].map((e) => e.textContent),
    address: [...document.querySelectorAll('[data-item-id="address"]')].map((e) => e.textContent),
    phone: [...document.querySelectorAll('[data-item-id^="phone:"]')].map((e) => e.textContent),
  }));
  await writeFile(
    '.discovery/phase08/map-inspection.json',
    JSON.stringify({ status: response?.status(), url: page.url(), ...result }, null, 2),
  );
  console.log(result);
} catch (error) {
  console.log(String(error));
}
await browser.close();
