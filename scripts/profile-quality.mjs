import { chromium, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const phase = process.env.MEASURE_PHASE ?? 'phase07d';
if (!['phase07d', 'phase08'].includes(phase)) throw Error('Invalid profile phase');
const scope = process.env.PROFILE_ROUTES?.split(',');
const prior = scope
  ? JSON.parse(await readFile(`artifacts/${phase}/route-profiles.json`, 'utf8'))
  : null;
const results = prior?.results.filter((row) => !scope.includes(row.id)) ?? [];
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  for (const [id, path] of [
    ['home', '/'],
    ['about', '/about/'],
    ['services', '/services/'],
    ['contact', '/contact/'],
    ['terms', '/1الشروط-والأحكام/'],
    ['privacy', '/1سياسة-الخصوصية/'],
  ]) {
    if (scope && !scope.includes(id)) continue;
    const requestedDpr = width < 768 ? 3 : 2;
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: requestedDpr,
      hasTouch: width < 768,
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.routeProfile = { longTasks: [], shifts: [] };
      if (PerformanceObserver.supportedEntryTypes.includes('longtask'))
        new PerformanceObserver((list) =>
          window.routeProfile.longTasks.push(
            ...list.getEntries().map((e) => ({ start: e.startTime, duration: e.duration })),
          ),
        ).observe({ type: 'longtask', buffered: true });
      new PerformanceObserver((list) =>
        window.routeProfile.shifts.push(
          ...list.getEntries().map((e) => ({ value: e.value, recent: e.hadRecentInput })),
        ),
      ).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(`http://127.0.0.1:3100${path}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
    await page.waitForTimeout(1200);
    const cdp = await context.newCDPSession(page);
    await cdp.send('Performance.enable');
    const metrics = async () =>
      Object.fromEntries(
        (await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]),
      );
    const frames = () => page.locator('canvas').evaluate((c) => Number(c.dataset.frames));
    async function sample(mode) {
      const before = await metrics(),
        f = await frames(),
        begin = await page.evaluate(() => performance.now());
      await page.waitForTimeout(1200);
      const after = await metrics(),
        end = await page.evaluate(() => performance.now());
      return {
        mode,
        milliseconds: end - begin,
        frames: (await frames()) - f,
        taskMilliseconds: (after.TaskDuration - before.TaskDuration) * 1000,
        scriptMilliseconds: (after.ScriptDuration - before.ScriptDuration) * 1000,
        layoutCount: after.LayoutCount - before.LayoutCount,
      };
    }
    const active = await sample(
      id === 'terms' || id === 'privacy' ? 'settled-legal' : 'autonomous',
    );
    await page.locator('.footer-preferences > summary').click();
    await page.locator('.scene-motion-control').click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(1800);
    const paused = await sample('paused');
    await page.evaluate(() =>
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
    );
    await page.waitForTimeout(600);
    const box = await page.locator('.brand-presentation').boundingBox();
    const offscreen = {
      fullyOutside: box.y + box.height < 0 || box.y > height,
      ...(await sample('footer / offscreen when fullyOutside')),
    };
    const runtime = await page.evaluate(() => {
      const c = document.querySelector('canvas'),
        gl = c.getContext('webgl2'),
        ext = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null,
        dataset: { ...c.dataset },
        buffer: [c.width, c.height],
        sceneImport: performance.getEntriesByName('brand-scene-import')[0]?.startTime,
        sceneReady: performance.getEntriesByName('brand-scene-ready')[0]?.startTime,
        geometry: performance.getEntriesByName('brand-geometry')[0]?.duration,
        environment: performance.getEntriesByName('brand-environment')[0]?.duration,
        jsHeap: performance.memory
          ? {
              used: performance.memory.usedJSHeapSize,
              total: performance.memory.totalJSHeapSize,
              limit: performance.memory.jsHeapSizeLimit,
            }
          : null,
        ...window.routeProfile,
      };
    });
    results.push({
      id,
      viewport: { width, height, requestedDpr },
      browser: browser.version(),
      active,
      paused,
      offscreen,
      runtime,
    });
    console.log(
      JSON.stringify({
        id,
        width,
        activeFrames: active.frames,
        pausedFrames: paused.frames,
        offscreen: offscreen.fullyOutside,
        taskMilliseconds: active.taskMilliseconds,
      }),
    );
    await context.close();
  }
}
await browser.close();
await writeFile(
  `artifacts/${phase}/route-profiles.json`,
  JSON.stringify(
    {
      method:
        'Isolated local headless Chrome, renderer recorded per result, unthrottled; 1200ms windows; no representative phone or field claims',
      results,
    },
    null,
    2,
  ),
);
