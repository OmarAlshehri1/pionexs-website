import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
const page = await browser.newPage();
for (const [id, path] of [
  ['home', '/'],
  ['about', '/about/'],
  ['services', '/services/'],
  ['contact', '/contact/'],
  ['terms', '/1الشروط-والأحكام/'],
  ['privacy', '/1سياسة-الخصوصية/'],
]) {
  const response = await page.goto(`http://127.0.0.1:3100${path}`);
  const data = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name=description]')?.content,
    language: document.documentElement.lang,
    direction: document.documentElement.dir,
    headings: [...document.querySelectorAll('h1,h2,h3')].map((e) => ({
      level: e.tagName,
      text: e.textContent.trim(),
    })),
    metadata: [
      ...document.querySelectorAll('meta[name],meta[property],link[rel=canonical],link[hreflang]'),
    ].map((e) => e.outerHTML),
    schema: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent),
    contacts: [...document.querySelectorAll('a[href^="tel:"],a[href^="mailto:"]')].map((e) => ({
      href: e.href,
      text: e.textContent.trim(),
    })),
    externalLinks: [...document.querySelectorAll('a[href^="https:"]')].map((e) => ({
      href: e.href,
      rel: e.rel,
      target: e.target,
    })),
  }));
  results.push({
    id,
    path,
    status: response.status(),
    headers: await response.allHeaders(),
    ...data,
  });
}
await browser.close();
await writeFile('artifacts/phase08/production-pages.json', JSON.stringify(results, null, 2));
console.log('Recorded six actual production responses and semantic graphs');
