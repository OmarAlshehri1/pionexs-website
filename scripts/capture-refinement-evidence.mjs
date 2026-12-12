import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
const dir = 'artifacts/phase07c/final';
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const stillsOnly = process.env.CAPTURE_STILLS_ONLY === '1';
const prior = stillsOnly ? JSON.parse(await readFile(`${dir}/manifest.json`, 'utf8')) : null;
const manifest = { browser: browser.version(), files: [], recordings: prior?.recordings ?? [] };
const sections = ['introduction', 'about', 'approach', 'practice', 'process', 'contact'];
async function shot(page, name, label, fullPage = false) {
  await page.screenshot({ path: `${dir}/${name}.png`, fullPage });
  manifest.files.push({ name: `${name}.png`, label });
}
async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450);
}
for (const [width, height] of [
  [1920, 1080],
  [1440, 1000],
  [1280, 720],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
  [320, 740],
]) {
  const p = await browser.newPage({ viewport: { width, height } });
  await p.goto('http://127.0.0.1:3100');
  await settle(p);
  await expect(p.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /ready|unavailable/,
    { timeout: 25000 },
  );
  await shot(p, `home-${width}`, `Opening ${width} × ${height}`);
  if ([1440, 390].includes(width))
    await shot(
      p,
      `home-${width}-full`,
      `Complete homepage ${width}px (fixed scene appears at capture scroll position)`,
      true,
    );
  for (const id of sections) {
    await p.locator(`[data-sculpture-slot=${id}]`).evaluate((el) =>
      scrollTo({
        top:
          el.getBoundingClientRect().top +
          scrollY +
          el.getBoundingClientRect().height / 2 -
          innerHeight * 0.55,
        behavior: 'instant',
      }),
    );
    await p.waitForTimeout(500);
    await shot(p, `sculpture-${width}-${id}`, `${id}: reserved sculpture frame ${width}px`);
    if ([1440, 390].includes(width) && id !== 'introduction') {
      await p
        .locator(`#${id} .chapter-copy`)
        .evaluate((el) =>
          scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
        );
      await p.waitForTimeout(500);
      await shot(p, `copy-${width}-${id}`, `${id}: editorial composition ${width}px`);
    }
  }
  if ([1440, 390].includes(width)) {
    for (const [id, path] of [
      ['about', '/about/'],
      ['services', '/services/'],
      ['contact', '/contact/'],
      ['terms', '/1الشروط-والأحكام/'],
      ['privacy', '/1سياسة-الخصوصية/'],
    ]) {
      await p.goto(`http://127.0.0.1:3100${path}`);
      await settle(p);
      await shot(p, `${id}-${width}`, `${id} secondary ${width}px`);
      await shot(p, `${id}-${width}-full`, `${id} complete ${width}px`, true);
    }
  }
  await p.close();
  console.log(`Evidence ${width}px`);
}
// Explicit alternative states, process progression and transition frames.
const p = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto('http://127.0.0.1:3100');
await settle(p);
await p.waitForTimeout(2000);
for (let i = 0; i < 4; i++) {
  await p
    .locator('.process-stages li')
    .nth(i)
    .evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.25,
        behavior: 'instant',
      }),
    );
  await p.waitForTimeout(700);
  await shot(p, `process-stage-${i + 1}`, `Process stage ${i + 1}`);
}
for (let i = 0; i < 6; i++) {
  const d = p.locator('.practice-disclosure').nth(i);
  await d.locator('summary').scrollIntoViewIfNeeded();
  if (!(await d.evaluate((el) => el.open))) await d.locator('summary').click();
  await p.waitForTimeout(400);
  await shot(p, `service-selected-${i + 1}`, `Service explorer selection ${i + 1}`);
}
await p.goto('http://127.0.0.1:3100');
await settle(p);
await p.waitForTimeout(2000);
const band = await p.evaluate(() => {
  const a = document.querySelector('[data-sculpture-slot=introduction]').getBoundingClientRect(),
    b = document.querySelector('[data-sculpture-slot=about]').getBoundingClientRect();
  return { start: a.bottom + scrollY, end: b.top + scrollY };
});
for (let i = 0; i <= 6; i++) {
  await p.evaluate(
    (y) => scrollTo({ top: y, behavior: 'instant' }),
    band.start + ((band.end - band.start) * i) / 6 - 550,
  );
  await p.waitForTimeout(700);
  await shot(p, `transition-${i}`, `Hero to About crossing ${i}/6`);
}
await p.close();
for (const state of ['reduced', 'no-js', 'no-webgl', 'enlarged']) {
  const c = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: state === 'reduced' ? 'reduce' : 'no-preference',
    javaScriptEnabled: state !== 'no-js',
  });
  const p = await c.newPage();
  if (state === 'no-webgl')
    await p.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (...args) {
        return String(args[0]).startsWith('webgl') ? null : original.apply(this, args);
      };
    });
  await p.goto('http://127.0.0.1:3100');
  await settle(p);
  await p.waitForTimeout(1200);
  if (state === 'enlarged') {
    await p.setViewportSize({ width: 320, height: 740 });
    await p.evaluate(() => {
      const s = document.createElement('style');
      s.nonce = document.querySelector('script').nonce;
      s.textContent = 'html{font-size:32px}';
      document.head.append(s);
    });
    await settle(p);
  }
  await shot(p, `${state}-opening`, `${state} opening`);
  await p.locator('#about .chapter-copy').scrollIntoViewIfNeeded();
  await settle(p);
  await shot(p, `${state}-about`, `${state} About`);
  await c.close();
}
if (!stillsOnly) {
  for (const [name, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    const c = await browser.newContext({
      viewport: { width, height },
      hasTouch: name === 'mobile',
      recordVideo: { dir, size: { width, height } },
    });
    const p = await c.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto('http://127.0.0.1:3100');
    await expect(p.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
    await settle(p);
    await p.waitForTimeout(1200);
    await p.evaluate(async () => {
      const end = document.documentElement.scrollHeight - innerHeight;
      const speed = 420;
      for (const [start, finish] of [
        [0, end],
        [end, 0],
      ]) {
        const duration = (Math.abs(finish - start) / speed) * 1000;
        const begin = performance.now();
        await new Promise((resolve) => {
          function tick(now) {
            const t = Math.min(1, (now - begin) / duration);
            scrollTo({ top: start + (finish - start) * t, behavior: 'instant' });
            if (t < 1) requestAnimationFrame(tick);
            else resolve();
          }
          requestAnimationFrame(tick);
        });
        await new Promise((r) => setTimeout(r, 1200));
      }
    });
    const video = p.video();
    await c.close();
    await video.saveAs(`${dir}/walkthrough-${name}.webm`);
    manifest.recordings.push({
      name: `walkthrough-${name}.webm`,
      label: `Slow continuous ${name} scroll: hero → footer → hero`,
      errors,
    });
    console.log(`Recorded ${name}`);
  }
  // Dedicated quiet observation: no pointer movement or scrolling for 18 seconds.
  for (const kind of ['autonomous', 'pointer-pause']) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      recordVideo: { dir, size: { width: 1440, height: 1000 } },
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('http://127.0.0.1:3100');
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
    const samples = [];
    if (kind === 'autonomous') {
      for (let i = 0; i < 18; i++) {
        samples.push(await page.locator('canvas').evaluate((c) => ({ ...c.dataset })));
        await page.waitForTimeout(1000);
      }
    } else {
      const box = await page.locator('.journey-layer').boundingBox();
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 4;
        await page.mouse.move(
          box.x + box.width * (0.5 + Math.cos(angle) * 0.3),
          box.y + box.height * (0.5 + Math.sin(angle) * 0.3),
        );
        await page.waitForTimeout(120);
      }
      await page.mouse.move(5, 130);
      await page.waitForTimeout(2000);
      await page.locator('.scene-motion-control').click();
      await page.mouse.move(5, 130);
      await page.waitForTimeout(6000);
      await page.locator('.scene-motion-control').click();
      await page.mouse.move(5, 130);
      await page.waitForTimeout(3000);
    }
    const video = page.video();
    await context.close();
    await video.saveAs(`${dir}/${kind}.webm`);
    manifest.recordings.push({
      name: `${kind}.webm`,
      label:
        kind === 'autonomous'
          ? '18 seconds without pointer or scroll: autonomous float and lighting'
          : 'Pointer response, return to idle, six-second pause and resume',
      errors,
      quietSeconds: kind === 'autonomous' ? 18 : 0,
      samples,
    });
    console.log(`Recorded ${kind}`);
  }
}
await browser.close();
await writeFile(`${dir}/manifest.json`, JSON.stringify(manifest, null, 2));
