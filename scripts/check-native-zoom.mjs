import { chromium, expect } from '@playwright/test';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
// Browser-level zoom in an isolated profile, using the documented tabs API:
// https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom
const temp = await mkdtemp(join(tmpdir(), 'pionexs-zoom-'));
const extension = join(temp, 'extension');
const phase = process.env.MEASURE_PHASE ?? 'phase07d';
if (!['phase07d', 'phase08'].includes(phase)) throw Error('Invalid measure phase');
const output = `artifacts/${phase}/zoom`;
await mkdir(extension);
await mkdir(output, { recursive: true });
await writeFile(
  join(extension, 'manifest.json'),
  JSON.stringify({
    manifest_version: 3,
    name: 'Local zoom validation',
    version: '1.0',
    permissions: ['tabs'],
    host_permissions: ['http://127.0.0.1:3100/*'],
    background: { service_worker: 'background.js' },
  }),
);
await writeFile(
  join(extension, 'background.js'),
  'chrome.runtime.onInstalled.addListener(() => {});',
);
let context;
const results = [];
try {
  context = await chromium.launchPersistentContext(join(temp, 'profile'), {
    channel: 'chromium',
    headless: true,
    viewport: null,
    reducedMotion: 'reduce',
    args: [
      '--window-size=1280,960',
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
    ],
  });
  const worker =
    context.serviceWorkers()[0] ??
    (await context.waitForEvent('serviceworker', { timeout: 15000 }));
  const page = context.pages()[0];
  const cdp = await context.newCDPSession(page);
  const { windowId } = await cdp.send('Browser.getWindowForTarget');
  const { bounds } = await cdp.send('Browser.getWindowBounds', { windowId });
  const initial = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
  await cdp.send('Browser.setWindowBounds', {
    windowId,
    bounds: {
      width: bounds.width + 1280 - initial.width,
      height: bounds.height + 960 - initial.height,
    },
  });

  async function capture(name) {
    await page.waitForTimeout(500);
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: false,
    });
    await writeFile(`${output}/${name}.png`, Buffer.from(data, 'base64'));
  }
  for (const factor of [2, 4]) {
    for (const [id, path] of [
      ['home', '/'],
      ['about', '/about/'],
      ['services', '/services/'],
      ['contact', '/contact/'],
      ['terms', '/1الشروط-والأحكام/'],
      ['privacy', '/1سياسة-الخصوصية/'],
    ]) {
      await page.goto(`http://127.0.0.1:3100${path}`);
      const actual = await worker.evaluate(async (factor) => {
        const tabs = await chrome.tabs.query({ url: 'http://127.0.0.1:3100/*' });
        await chrome.tabs.setZoom(tabs[0].id, factor);
        return chrome.tabs.getZoom(tabs[0].id);
      }, factor);
      expect(actual).toBeCloseTo(factor, 8);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(350);
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        dpr: devicePixelRatio,
        clientWidth: document.documentElement.clientWidth,
        mobile: matchMedia('(max-width:767px)').matches,
      }));
      expect(metrics.scrollWidth, `${id} browser zoom ${factor}`).toBeLessThanOrEqual(
        metrics.width + 1,
      );
      await capture(`${id}-${factor * 100}`);
      if (id === 'home') {
        await page
          .locator('.published-statistics')
          .evaluate((el) =>
            scrollTo({ top: el.getBoundingClientRect().top + scrollY - 120, behavior: 'instant' }),
          );
        const lines = await page.locator('.statistic-number').evaluateAll((groups) =>
          groups.map((el) => {
            const text = el.firstChild;
            const range = document.createRange();
            range.selectNodeContents(text);
            return [...range.getClientRects()].map((r) => r.top);
          }),
        );
        for (const line of lines) expect(new Set(line).size).toBe(1);
        await capture(`statistics-${factor * 100}`);
      }
      results.push({ id, factor: actual, ...metrics });
    }
  }
  await writeFile(
    `${output}/results.json`,
    JSON.stringify(
      {
        browser: context.browser().version(),
        method: 'Native tabs.setZoom / getZoom, isolated temporary profile; no CSS zoom',
        results,
      },
      null,
      2,
    ),
  );
  console.log(JSON.stringify(results));
} finally {
  await context?.close();
  await rm(temp, { recursive: true, force: true });
}
