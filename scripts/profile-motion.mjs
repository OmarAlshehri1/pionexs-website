import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const directory = `artifacts/${process.env.MEASURE_PHASE ?? 'phase06'}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.motionProfile = { longTasks: [] };
    if (PerformanceObserver.supportedEntryTypes.includes('longtask'))
      new PerformanceObserver((list) =>
        window.motionProfile.longTasks.push(
          ...list
            .getEntries()
            .map((entry) => ({ start: entry.startTime, duration: entry.duration })),
        ),
      ).observe({ type: 'longtask', buffered: true });
  });
  await page.goto('http://127.0.0.1:3100');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
    timeout: 25000,
  });
  await page.waitForTimeout(1600);
  const cdp = await context.newCDPSession(page);
  await cdp.send('Performance.enable');
  const before = await cdp.send('Performance.getMetrics');
  await cdp.send('Tracing.start', {
    categories: 'devtools.timeline,blink.user_timing',
    transferMode: 'ReturnAsStream',
  });
  const scroll = await page.evaluate(async () => {
    const begin = performance.now();
    const intervals = [];
    let previous = begin;
    const end = document.documentElement.scrollHeight - innerHeight;
    const duration = 10000;
    await new Promise((resolve) => {
      const tick = (now) => {
        intervals.push(now - previous);
        previous = now;
        const p = Math.min(1, (now - begin) / duration);
        // Forward through every section, then reverse across the final two viewports.
        scrollTo({
          top: p < 0.8 ? (end * p) / 0.8 : end - (innerHeight * 2 * (p - 0.8)) / 0.2,
          behavior: 'instant',
        });
        if (p < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
    return {
      begin,
      end: performance.now(),
      intervals,
      finalY: scrollY,
      pageHeight: document.documentElement.scrollHeight,
    };
  });
  const after = await cdp.send('Performance.getMetrics');
  const completed = new Promise((resolve) => cdp.once('Tracing.tracingComplete', resolve));
  await cdp.send('Tracing.end');
  const { stream } = await completed;
  let trace = '';
  while (true) {
    const chunk = await cdp.send('IO.read', { handle: stream });
    trace += chunk.data;
    if (chunk.eof) break;
  }
  await cdp.send('IO.close', { handle: stream });
  await writeFile(`${directory}/trace-${width}.json`, trace);
  const events = JSON.parse(trace).traceEvents;
  const eventTotals = {};
  for (const event of events)
    if (
      ['Layout', 'UpdateLayoutTree', 'Paint', 'FunctionCall'].includes(event.name) &&
      event.ph === 'X'
    ) {
      eventTotals[event.name] ??= { count: 0, milliseconds: 0 };
      eventTotals[event.name].count++;
      eventTotals[event.name].milliseconds += (event.dur ?? 0) / 1000;
    }
  const metric = (result) =>
    Object.fromEntries(result.metrics.map((item) => [item.name, item.value]));
  const a = metric(before),
    b = metric(after);
  const delta = Object.fromEntries(
    [
      'TaskDuration',
      'ScriptDuration',
      'LayoutDuration',
      'RecalcStyleDuration',
      'LayoutCount',
      'RecalcStyleCount',
    ].map((name) => [name, b[name] - a[name]]),
  );
  await page.waitForTimeout(1000);
  const offscreenBefore = await page.locator('canvas').getAttribute('data-frames');
  await page.waitForTimeout(600);
  const offscreenAfter = await page.locator('canvas').getAttribute('data-frames');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(2200);
  const idleBefore = Number(await page.locator('canvas').getAttribute('data-frames'));
  await page.waitForTimeout(600);
  const idleAfter = Number(await page.locator('canvas').getAttribute('data-frames'));
  const intervals = scroll.intervals.slice(1).sort((x, y) => x - y);
  const runtime = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const gl = canvas.getContext('webgl2');
    const extension = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      renderer: extension ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL) : null,
      longTasks: window.motionProfile.longTasks,
      animatedStyleAttributes: document.querySelectorAll('main [style]').length,
    };
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(700);
  const reduced = await page.locator('.home-opening').evaluate((el) => ({
    running: el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
    scene: el.querySelector('.brand-presentation').dataset.scene,
  }));
  results.push({
    browser: browser.version(),
    viewport: { width, height },
    scroll: {
      durationMs: scroll.end - scroll.begin,
      beginTimeMs: scroll.begin,
      endTimeMs: scroll.end,
      samples: intervals.length,
      medianRafIntervalMs: intervals[Math.floor(intervals.length * 0.5)],
      p95RafIntervalMs: intervals[Math.floor(intervals.length * 0.95)],
      maxRafIntervalMs: intervals.at(-1),
    },
    delta,
    eventTotals,
    offscreenAdditionalFrames: Number(offscreenAfter) - Number(offscreenBefore),
    idleAdditionalFrames: idleAfter - idleBefore,
    reduced,
    ...runtime,
    longTasksDuringScroll: runtime.longTasks.filter(
      (task) => task.start < scroll.end && task.start + task.duration > scroll.begin,
    ),
  });
  await context.close();
}
await browser.close();
await writeFile(`${directory}/motion-profile.json`, JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
