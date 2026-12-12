import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = 'artifacts/phase07c';
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  const c = await browser.newContext({ viewport: { width, height } });
  const page = await c.newPage();
  await page.addInitScript(() => {
    window.sculptureProfile = { longTasks: [], shifts: [] };
    if (PerformanceObserver.supportedEntryTypes.includes('longtask'))
      new PerformanceObserver((list) =>
        window.sculptureProfile.longTasks.push(
          ...list.getEntries().map((e) => ({ start: e.startTime, duration: e.duration })),
        ),
      ).observe({ type: 'longtask', buffered: true });
    new PerformanceObserver((list) =>
      window.sculptureProfile.shifts.push(
        ...list.getEntries().map((e) => ({ value: e.value, recent: e.hadRecentInput })),
      ),
    ).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('http://127.0.0.1:3100');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
    timeout: 25000,
  });
  await page.waitForTimeout(1500);
  const cdp = await c.newCDPSession(page);
  await cdp.send('Performance.enable');
  const metrics = async () =>
    Object.fromEntries(
      (await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]),
    );
  const frames = () => page.locator('canvas').evaluate((c) => Number(c.dataset.frames));
  async function windowSample(mode, duration, action) {
    const before = await metrics(),
      f = await frames();
    const begin = await page.evaluate(() => performance.now());
    if (action) await action();
    else await page.waitForTimeout(duration);
    const end = await page.evaluate(() => performance.now());
    const after = await metrics();
    return {
      mode,
      duration: end - begin,
      frames: (await frames()) - f,
      cadence: await page.locator('canvas').getAttribute('data-cadence'),
      begin,
      end,
      metrics: Object.fromEntries(
        [
          'TaskDuration',
          'ScriptDuration',
          'LayoutDuration',
          'RecalcStyleDuration',
          'LayoutCount',
        ].map((k) => [k, after[k] - before[k]]),
      ),
    };
  }
  const idle = await windowSample('autonomous', 6000);
  const moving = await windowSample('forward-reverse-scroll', 10000, () =>
    page.evaluate(async () => {
      const end = document.documentElement.scrollHeight - innerHeight,
        start = performance.now();
      await new Promise((resolve) => {
        function tick(now) {
          let p = Math.min(1, (now - start) / 10000);
          scrollTo({ top: end * (p <= 0.5 ? p * 2 : (1 - p) * 2), behavior: 'instant' });
          if (p < 1) requestAnimationFrame(tick);
          else resolve();
        }
        requestAnimationFrame(tick);
      });
    }),
  );
  await page.locator('.scene-motion-control').click();
  await page.mouse.move(5, 130);
  await page.waitForTimeout(2000);
  const paused = await windowSample('paused', 1500);
  await page.locator('.scene-motion-control').click();
  await page.mouse.move(5, 130);
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  const hidden = await windowSample('document-hidden', 700);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  let offscreen = null;
  if (width < 768) {
    await page.evaluate(() =>
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
    );
    await page.waitForTimeout(600);
    const box = await page.locator('.journey-layer').boundingBox();
    offscreen = {
      box,
      fullyOutside: box.y + box.height < 0 || box.y > height,
      ...(await windowSample('offscreen', 1000)),
    };
  }
  const runtime = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const gl = canvas.getContext('webgl2'),
      ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : null,
      buffer: [canvas.width, canvas.height],
      dataset: { ...canvas.dataset },
      longTasks: window.sculptureProfile.longTasks,
      shifts: window.sculptureProfile.shifts,
      styleAttributes: document.querySelectorAll('.home-opening [style]').length,
    };
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(700);
  const reduced = {
    scene: await page.locator('.brand-presentation').getAttribute('data-scene'),
    running: await page
      .locator('.home-journey')
      .evaluate(
        (el) => el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
      ),
  };
  results.push({
    browser: browser.version(),
    width,
    height,
    idle,
    moving,
    paused,
    hidden,
    offscreen,
    reduced,
    ...runtime,
  });
  await c.close();
}
await browser.close();
await writeFile(`${dir}/refinement-profile.json`, JSON.stringify(results, null, 2));
console.log(
  results.map((x) => ({
    width: x.width,
    idle: x.idle,
    paused: x.paused,
    hidden: x.hidden,
    offscreen: x.offscreen,
    reduced: x.reduced,
  })),
);
