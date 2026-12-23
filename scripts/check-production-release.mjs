// Run after a production-origin build, or pass --live to verify the public canonical domain.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout } from 'node:timers/promises';
import { JSDOM } from 'jsdom';

const canonical = 'https://pionexs.com';
const loopback = 'http://127.0.0.1:3120';
const live = process.argv.includes('--live');
const target = live ? canonical : loopback;
const pairs = [
  ['/', '/en/'],
  ['/about/', '/en/about/'],
  ['/services/', '/en/services/'],
  ['/contact/', '/en/contact/'],
  ['/1الشروط-والأحكام/', '/en/terms/'],
  ['/1سياسة-الخصوصية/', '/en/privacy/'],
];
const absolute = (path) => new URL(path, canonical).href;
const expectedLanguages = ([ar, en]) => ({
  ar: absolute(ar),
  en: absolute(en),
  'x-default': absolute(ar),
});
const request = (path) =>
  fetch(new URL(path, target), { redirect: 'manual', signal: AbortSignal.timeout(20000) });
const server = live
  ? null
  : spawn(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', '3120'],
      {
        env: {
          ...process.env,
          SITE_ENV: 'production',
          APP_ORIGIN: canonical,
          NEXT_TELEMETRY_DISABLED: '1',
        },
        stdio: 'inherit',
      },
    );
try {
  if (server) {
    let ready = false;
    for (let attempt = 0; attempt < 60 && server.exitCode === null; attempt++) {
      try {
        ready = (await request('/')).status === 200;
        if (ready) break;
      } catch {
        // Next has not opened the local listener yet.
      }
      await setTimeout(250);
    }
    assert.ok(ready, 'Production server did not become reachable.');
  }
  for (const pair of pairs) {
    for (const [locale, path] of [
      ['ar', pair[0]],
      ['en', pair[1]],
    ]) {
      const response = await request(path);
      assert.equal(response.status, 200, path);
      assert.equal(response.headers.get('x-robots-tag'), null, path);
      const { document } = new JSDOM(await response.text()).window;
      assert.equal(document.documentElement.lang, locale, path);
      assert.equal(document.documentElement.dir, locale === 'ar' ? 'rtl' : 'ltr', path);
      assert.equal(document.querySelector('meta[name="robots"]')?.content, 'index, follow', path);
      assert.deepEqual(
        Array.from(document.querySelectorAll('link[rel="canonical"]'), (link) => link.href),
        [absolute(path)],
        path,
      );
      const equivalent = absolute(locale === 'ar' ? pair[1] : pair[0]);
      for (const selector of ['.header-language', '.mobile-menu-panel']) {
        const link = document.querySelector(`${selector} .language-switch a`);
        assert.ok(link, `${path}: missing language link in ${selector}`);
        assert.equal(new URL(link.getAttribute('href'), canonical).href, equivalent, path);
      }
      const alternates = Object.fromEntries(
        Array.from(document.querySelectorAll('link[rel="alternate"][hreflang]'), (link) => [
          link.hreflang,
          link.href,
        ]),
      );
      assert.deepEqual(alternates, expectedLanguages(pair), path);
      console.log(`200 indexable ${path}`);
    }
  }
  const robots = await request('/robots.txt');
  assert.equal(robots.status, 200);
  const rules = await robots.text();
  assert.match(rules, /^Allow: \/$/m);
  assert.match(rules, /^Disallow: \/dev\/$/m);
  assert.doesNotMatch(rules, /^Disallow: \/(?:en\/)?$/m);
  assert.ok(rules.includes(`Sitemap: ${canonical}/sitemap.xml`));

  const sitemap = await request('/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = new JSDOM(await sitemap.text(), { contentType: 'application/xml' }).window.document;
  const entries = Array.from(
    xml.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'url'),
  );
  assert.deepEqual(
    entries
      .map(
        (entry) =>
          entry.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')[0]
            .textContent,
      )
      .sort(),
    pairs.flat().map(absolute).sort(),
  );
  for (const entry of entries) {
    const loc = entry.getElementsByTagNameNS(
      'http://www.sitemaps.org/schemas/sitemap/0.9',
      'loc',
    )[0].textContent;
    const pair = pairs.find((candidate) => candidate.map(absolute).includes(loc));
    const alternates = Object.fromEntries(
      Array.from(entry.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link'), (link) => [
        link.getAttribute('hreflang'),
        link.getAttribute('href'),
      ]),
    );
    assert.deepEqual(alternates, expectedLanguages(pair), loc);
  }
  for (const path of ['/page-sitemap.xml', '/wp-sitemap.xml', '/sitemap_index.xml']) {
    const response = await request(path);
    assert.equal(response.status, 308, path);
    assert.equal(
      new URL(response.headers.get('location'), loopback).pathname,
      '/sitemap.xml',
      path,
    );
  }
  for (const path of ['/unknown/', '/en/unknown/', '/dev/typography/']) {
    const response = await request(path);
    assert.equal(response.status, 404, path);
    assert.match(response.headers.get('x-robots-tag') ?? '', /noindex/, path);
  }
  console.log(
    'Production robots, 12 sitemap entries with reciprocal alternates, legacy redirects and 404s passed.',
  );
} finally {
  if (server && server.exitCode === null) {
    server.kill('SIGTERM');
    await once(server, 'exit');
  }
}
