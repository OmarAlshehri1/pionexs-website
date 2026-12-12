import { chromium, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = `artifacts/${process.env.MEASURE_PHASE ?? 'phase07'}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const [id, path] of [
  ['home', '/'],
  ['about', '/about/'],
  ['services', '/services/'],
  ['contact', '/contact/'],
  ['terms', '/1الشروط-والأحكام/'],
  ['privacy', '/1سياسة-الخصوصية/'],
]) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  const bodies = [];
  const pending = [];
  page.on('response', (response) => {
    if (response.url().startsWith('http://127.0.0.1:3100'))
      pending.push(
        (async () => {
          try {
            const buffer = await response.body();
            bodies.push({
              url: response.url(),
              type: response.request().resourceType(),
              decoded: buffer.length,
              gzip: gzipSync(buffer).length,
            });
          } catch {}
        })(),
      );
  });
  await page.goto(`http://127.0.0.1:3100${path}`);
  await page.evaluate(() => document.fonts.ready);
  if (await page.locator('.brand-presentation').count())
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
  await page.waitForTimeout(1300);
  await Promise.all(pending);
  const runtime = await page.evaluate(() => ({
    importTime: performance.getEntriesByName('brand-scene-import')[0]?.startTime,
    resources: performance
      .getEntriesByType('resource')
      .map((r) => ({ url: r.name, start: r.startTime })),
    canvasCount: document.querySelectorAll('canvas').length,
  }));
  const scripts = bodies.filter((b) => b.type === 'script');
  const deferred = scripts.filter(
    (s) =>
      runtime.importTime !== undefined &&
      runtime.resources.some((r) => r.url === s.url && r.start >= runtime.importTime),
  );
  const sum = (rows, key) => rows.reduce((n, b) => n + b[key], 0);
  results.push({
    page: id,
    path,
    browser: browser.version(),
    viewport: { width: 1440, height: 1000 },
    initialScriptGzip: sum(
      scripts.filter((s) => !deferred.includes(s)),
      'gzip',
    ),
    deferredScriptGzip: sum(deferred, 'gzip'),
    scriptDecoded: sum(scripts, 'decoded'),
    cssGzip: sum(
      bodies.filter((b) => b.type === 'stylesheet'),
      'gzip',
    ),
    cssDecoded: sum(
      bodies.filter((b) => b.type === 'stylesheet'),
      'decoded',
    ),
    fontDecoded: sum(
      bodies.filter((b) => b.type === 'font'),
      'decoded',
    ),
    imagesDecoded: sum(
      bodies.filter((b) => b.type === 'image'),
      'decoded',
    ),
    requestCount: bodies.length,
    runtime,
    resources: bodies,
  });
  await context.close();
}
await browser.close();
await writeFile(`${directory}/pages-performance.json`, JSON.stringify(results, null, 2));
console.log(results.map(({ runtime, resources, ...result }) => result));
