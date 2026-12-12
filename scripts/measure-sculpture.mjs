import { chromium, expect } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { mkdir, writeFile } from 'node:fs/promises';
const phase = process.env.MEASURE_PHASE ?? 'phase04';
if (!/^phase[0-9]{2}[bc]?$/.test(phase)) throw new Error('Invalid local evidence phase.');
const directory = `artifacts/${phase}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const bodies = [];
  const pending = [];
  await page.addInitScript(() => {
    window.sceneLab = { lcp: [], shifts: [] };
    new PerformanceObserver((list) =>
      window.sceneLab.lcp.push(
        ...list
          .getEntries()
          .map((x) => ({ time: x.startTime, size: x.size, element: x.element?.tagName })),
      ),
    ).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) =>
      window.sceneLab.shifts.push(
        ...list.getEntries().map((x) => ({ value: x.value, recentInput: x.hadRecentInput })),
      ),
    ).observe({ type: 'layout-shift', buffered: true });
  });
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
  await page.goto('http://127.0.0.1:3100');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
    timeout: 20000,
  });
  await page.waitForTimeout(1000);
  await Promise.all(pending);
  const baseline = await page.evaluate(() => ({
    lab: window.sceneLab,
    marks: performance.getEntriesByType('mark').map((x) => ({ name: x.name, time: x.startTime })),
    measures: performance
      .getEntriesByType('measure')
      .map((x) => ({ name: x.name, duration: x.duration })),
    resources: performance.getEntriesByType('resource').map((x) => ({
      url: x.name,
      start: x.startTime,
      transfer: x.transferSize,
      encoded: x.encodedBodySize,
      decoded: x.decodedBodySize,
    })),
    navigation: performance.getEntriesByType('navigation').map((x) => ({
      ttfb: x.responseStart,
      dom: x.domContentLoadedEventEnd,
      load: x.loadEventEnd,
    })),
  }));
  const importTime = baseline.marks.find((x) => x.name === 'brand-scene-import').time;
  const scripts = bodies
    .filter((x) => x.type === 'script')
    .map((x) => ({
      ...x,
      deferred: (baseline.resources.find((r) => r.url === x.url)?.start ?? 0) >= importTime,
    }));
  const sum = (list, key) => list.reduce((total, x) => total + x[key], 0);
  const gpu = await page.locator('canvas').evaluate((canvas) => {
    const gl = canvas.getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      vendor: ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : null,
      renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null,
      drawingBuffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      metrics: { ...canvas.dataset },
    };
  });
  const frameBefore = Number(await page.locator('canvas').getAttribute('data-frames'));
  await page.waitForTimeout(500);
  const frameAfter = Number(await page.locator('canvas').getAttribute('data-frames'));
  const item = {
    width,
    height,
    browser: browser.version(),
    initialScriptGzip: sum(
      scripts.filter((x) => !x.deferred),
      'gzip',
    ),
    initialScriptDecoded: sum(
      scripts.filter((x) => !x.deferred),
      'decoded',
    ),
    deferredScriptGzip: sum(
      scripts.filter((x) => x.deferred),
      'gzip',
    ),
    deferredScriptDecoded: sum(
      scripts.filter((x) => x.deferred),
      'decoded',
    ),
    cssGzip: sum(
      bodies.filter((x) => x.type === 'stylesheet'),
      'gzip',
    ),
    fontDecoded: sum(
      bodies.filter((x) => x.type === 'font'),
      'decoded',
    ),
    imagesDecoded: sum(
      bodies.filter((x) => x.type === 'image'),
      'decoded',
    ),
    idleFramesOver500ms: frameAfter - frameBefore,
    gpu,
    baseline,
    scripts,
  };
  results.push(item);
  console.log(JSON.stringify({ ...item, baseline: undefined, scripts: undefined }, null, 2));
  await context.close();
}
await browser.close();
await writeFile(`${directory}/performance.json`, JSON.stringify(results, null, 2));
