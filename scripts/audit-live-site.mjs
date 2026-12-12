import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = '.discovery/phase08';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext();
const page = await context.newPage();
const rows = [];
const discovered = new Set();
for (const path of [
  '/',
  '/about/',
  '/services/',
  '/contact/',
  '/1الشروط-والأحكام/',
  '/1سياسة-الخصوصية/',
  '/robots.txt',
  '/sitemap.xml',
  '/page-sitemap.xml',
  '/wp-sitemap.xml',
  '/sitemap_index.xml',
]) {
  const target = new URL(path, 'https://pionexs.com').href;
  try {
    const response = await page.goto(target, { waitUntil: 'domcontentloaded', timeout: 45000 });
    const result = await page.evaluate(() => ({
      title: document.title,
      lang: document.documentElement.lang,
      dir: document.documentElement.dir,
      description: document.querySelector('meta[name=description]')?.content,
      robots: document.querySelector('meta[name=robots]')?.content,
      canonical: document.querySelector('link[rel=canonical]')?.href,
      alternates: [...document.querySelectorAll('link[hreflang]')].map((e) => ({
        language: e.hreflang,
        href: e.href,
      })),
      headings: [...document.querySelectorAll('h1,h2,h3')].map((e) => ({
        level: e.tagName,
        text: e.textContent.trim(),
      })),
      links: [...document.querySelectorAll('a[href]')].map((e) => ({
        text: e.textContent.trim(),
        href: e.href,
      })),
      images: [...document.querySelectorAll('img')].map((e) => ({
        src: e.currentSrc || e.src,
        alt: e.alt,
      })),
      sharing: [...document.querySelectorAll('meta[property^="og:"],meta[name^="twitter:"]')].map(
        (e) => ({ name: e.getAttribute('property') || e.name, content: e.content }),
      ),
      structuredData: [...document.querySelectorAll('script[type="application/ld+json"]')].map(
        (e) => e.textContent,
      ),
      body: document.body?.innerText ?? document.documentElement.textContent,
      xmlUrls: [...document.querySelectorAll('loc')].map((e) => e.textContent),
    }));
    result.links.forEach(({ href }) => {
      if (href.startsWith('https://pionexs.com/')) discovered.add(href.split('#')[0]);
    });
    rows.push({
      requested: target,
      final: page.url(),
      status: response?.status(),
      headers: await response?.allHeaders(),
      ...result,
    });
    console.log(path, response?.status(), page.url());
  } catch (error) {
    rows.push({ requested: target, error: String(error) });
    console.log(path, 'unavailable');
  }
}
for (const origin of ['http://pionexs.com', 'http://www.pionexs.com', 'https://www.pionexs.com']) {
  try {
    const response = await context.request.get(origin, { maxRedirects: 0, timeout: 15000 });
    rows.push({ requested: origin, status: response.status(), headers: response.headers() });
  } catch (error) {
    rows.push({ requested: origin, error: String(error) });
  }
}
await writeFile(
  `${directory}/live-inventory.json`,
  JSON.stringify(
    {
      date: '2026-12-12',
      method: 'Ordinary read-only browser navigation; no submissions, probing or challenge bypass',
      rows,
      discovered: [...discovered],
    },
    null,
    2,
  ),
);
await browser.close();
