import { chromium, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { reviewRoot, origin, languages } from './final-review-config.mjs';
const browser = await chromium.launch({ channel: 'chrome' });
const results = [];
const browserSession = await browser.newBrowserCDPSession();
const gpu = await browserSession.send('SystemInfo.getInfo');
for (const locale of languages)
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
    });
    const page = await context.newPage();
    await page.goto(origin + (locale === 'ar' ? '/' : '/en/'));
    const stage = page.locator('.brand-presentation');
    await expect(stage).toHaveAttribute('data-scene', 'ready', { timeout: 25000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1700);
    const canvas = page.locator('canvas');
    const data = () => canvas.evaluate((c) => ({ ...c.dataset }));
    const initial = await data();
    await page.waitForTimeout(1500);
    const ambient = await data();
    await page.locator('.footer-preferences summary').click();
    await page.locator('.scene-motion-control').click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.mouse.move(0, 0);
    await page.waitForTimeout(2000);
    const paused = await data();
    await page.waitForTimeout(1000);
    const pausedEnd = await data();
    await page.evaluate(() => {
      window.motionSamples = [];
      window.motionSampling = true;
      let last = 0;
      function tick(t) {
        if (!window.motionSampling) return;
        const layer = document.querySelector('.journey-layer'),
          stage = document.querySelector('.brand-presentation'),
          rect = layer.getBoundingClientRect(),
          s = getComputedStyle(layer);
        if (t - last > 25) {
          window.motionSamples.push({
            time: t,
            scroll: scrollY,
            x: rect.x,
            y: rect.y,
            opacity: Number(s.opacity),
            transform: s.transform,
            target: stage.dataset.journeyTarget,
            chapter: stage.dataset.chapter,
            transition: stage.dataset.journeyTransition,
            canvases: document.querySelectorAll('canvas').length,
          });
          last = t;
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    for (const id of ['about', 'practice', 'approach', 'process']) {
      const e = page.locator(`#${id}`);
      if (await e.count()) {
        await e.evaluate((x) => x.scrollIntoView({ behavior: 'instant', block: 'start' }));
        await page.waitForTimeout(id === 'practice' ? 220 : 1750);
      }
    }
    await page.waitForTimeout(1700);
    const samples = await page.evaluate(() => {
      window.motionSampling = false;
      return window.motionSamples;
    });
    const end = await data();
    await page.waitForTimeout(1000);
    const rest = await data();
    results.push({
      locale,
      width,
      browser: browser.version(),
      renderer: gpu.gpu.devices,
      ambientFrames: Number(ambient.frames) - Number(initial.frames),
      pausedFrames: Number(pausedEnd.frames) - Number(paused.frames),
      settledFrames: Number(rest.frames) - Number(end.frames),
      samples,
    });
    await context.close();
  }
await browser.close();
await writeFile(`${reviewRoot}/motion-profile.json`, JSON.stringify(results, null, 2));
console.log(
  results.map(({ samples, ...r }) => ({
    ...r,
    samples: samples.length,
    oneCanvas: samples.every((s) => s.canvases === 1),
  })),
);
if (
  results.some(
    (r) => r.pausedFrames !== 0 || r.settledFrames !== 0 || r.samples.some((s) => s.canvases !== 1),
  )
)
  throw Error('Motion lifecycle profile failed');
