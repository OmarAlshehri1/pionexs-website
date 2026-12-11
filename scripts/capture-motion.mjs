import { chromium, expect } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const origin = new URL(process.env.CAPTURE_ORIGIN ?? 'http://127.0.0.1:3100');
if (
  !['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname) ||
  !['http:', 'https:'].includes(origin.protocol)
)
  throw new Error('Only local motion previews may be captured.');
const directory = 'artifacts/phase06/final';
await mkdir(directory, { recursive: true });
const files = [];
const recordings = [];
const browser = await chromium.launch({ channel: 'chrome' });
const galleryOnly = process.env.CAPTURE_GALLERY_ONLY === '1';
const studies = process.env.CAPTURE_MOTION_MODE === 'studies';
const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
async function shot(page, name, label, group, options = {}) {
  await page.screenshot({ path: `${directory}/${name}.png`, ...options });
  files.push({ name: `${name}.png`, label, group });
}
async function settled(page, graphics = true) {
  await page.evaluate(() => document.fonts.ready);
  if (graphics)
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
  await page.waitForTimeout(1100);
}
async function scroll(page, end, speed = 180) {
  await page.evaluate(
    async ({ end, speed }) => {
      const start = scrollY;
      const duration = (Math.abs(end - start) / speed) * 1000;
      const begin = performance.now();
      await new Promise((resolve) => {
        const tick = (time) => {
          const p = Math.min(1, (time - begin) / Math.max(1, duration));
          scrollTo({ top: start + (end - start) * p, behavior: 'instant' });
          if (p < 1) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });
    },
    { end, speed },
  );
}
if (!galleryOnly && studies) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  await page.goto(origin.origin);
  await settled(page);
  for (const id of ['about', 'approach', 'practice', 'process', 'contact']) {
    const y = await page
      .locator(`#${id}`)
      .evaluate((el) => el.getBoundingClientRect().top + scrollY - innerHeight * 0.6);
    await scroll(page, Math.max(0, y), 650);
    await page.waitForTimeout(120);
    await shot(
      page,
      `study-${id}-arrival`,
      `${id}: panel/heading arrival`,
      'Pass 03 — section and interaction study',
    );
    await scroll(page, y + 320, 250);
    await page.waitForTimeout(1100);
    await shot(
      page,
      `study-${id}-settled`,
      `${id}: settled editorial state`,
      'Pass 03 — section and interaction study',
    );
  }
  await page.locator('.practice-entry').nth(2).scrollIntoViewIfNeeded();
  await page.locator('.practice-entry').nth(2).hover();
  await page.waitForTimeout(450);
  await shot(
    page,
    'study-service-hover',
    'Directional service background and arrow',
    'Pass 03 — section and interaction study',
  );
  await page.mouse.move(0, 0);
  await page.locator('.practice-entry').nth(3).focus();
  await page.waitForTimeout(450);
  await shot(
    page,
    'study-service-focus',
    'Keyboard service feedback',
    'Pass 03 — section and interaction study',
  );
  for (const [width, height] of [
    [768, 1024],
    [390, 844],
    [320, 740],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(origin.origin);
    await settled(page);
    for (const id of ['about', 'practice', 'process', 'contact']) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(900);
      await shot(
        page,
        `study-${width}-${id}`,
        `${width}px ${id}`,
        'Pass 04 — mobile and tablet study',
      );
    }
    await page.locator('footer').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    await shot(
      page,
      `study-${width}-footer`,
      `${width}px footer rhythm`,
      'Pass 04 — mobile and tablet study',
    );
  }
  await context.close();
  await writeFile('artifacts/phase06/studies.json', JSON.stringify(files, null, 2));
  await browser.close();
  console.log(`Rendered interaction/responsive studies: ${files.length}`);
  process.exit(0);
}
if (!galleryOnly) {
  const context = await browser.newContext();
  const page = await context.newPage();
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
    await page.setViewportSize({ width, height });
    await page.goto(origin.origin);
    await settled(page);
    await shot(
      page,
      `opening-${width}`,
      `${width} × ${height}: opening`,
      'Responsive compositions',
    );
    await shot(page, `full-page-${width}`, `${width}px: complete page`, 'Responsive compositions', {
      fullPage: true,
    });
    console.log(`Captured ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin.origin);
  await settled(page);
  for (const id of ['about', 'approach', 'practice', 'process', 'contact']) {
    const y = await page
      .locator(`#${id}`)
      .evaluate((el) => el.getBoundingClientRect().top + scrollY - 360);
    await scroll(page, Math.max(0, y), 800);
    await page.waitForTimeout(700);
    await shot(
      page,
      `transition-${id}`,
      `Transition into ${id}`,
      'Section transitions and progress',
    );
  }
  await page.locator('.practice-entry').first().scrollIntoViewIfNeeded();
  await page.locator('.practice-entry').first().hover();
  await page.waitForTimeout(450);
  await shot(
    page,
    'service-hover',
    'Sand sweep and directional service feedback',
    'Practice interactions',
  );
  await page.mouse.move(0, 0);
  await page.keyboard.press('Tab');
  await page.locator('.practice-entry').nth(1).focus();
  await page.waitForTimeout(450);
  await shot(page, 'service-keyboard', 'Equivalent keyboard focus state', 'Practice interactions');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin.origin);
  await settled(page);
  await page.locator('.mobile-section-disclosure > summary').click();
  await page.waitForTimeout(450);
  await shot(
    page,
    'mobile-section-index',
    'Native mobile section index',
    'Section transitions and progress',
  );
  await context.close();
  for (const mode of ['reduced', 'no-js', 'unavailable']) {
    const c = await browser.newContext({
      viewport: { width: 390, height: 844 },
      ...(mode === 'reduced' ? { reducedMotion: 'reduce' } : {}),
      ...(mode === 'no-js' ? { javaScriptEnabled: false } : {}),
    });
    if (mode === 'unavailable')
      await c.addInitScript(() => {
        const original = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (...args) {
          return String(args[0]).startsWith('webgl') ? null : original.apply(this, args);
        };
      });
    const p = await c.newPage();
    await p.goto(origin.origin);
    await settled(p, false);
    await shot(
      p,
      `fallback-${mode}`,
      `${mode}: immediate original symbol and content`,
      'Static alternatives',
    );
    await p.locator('#process').scrollIntoViewIfNeeded();
    await p.waitForTimeout(650);
    await shot(p, `process-${mode}`, `${mode}: complete process`, 'Static alternatives');
    await c.close();
  }
  for (const concept of ['threshold', 'recede']) {
    const c = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      recordVideo: { dir: directory, size: { width: 1440, height: 1000 } },
    });
    const p = await c.newPage();
    await p.goto(`http://127.0.0.1:3000/dev/motion/?concept=${concept}`);
    await settled(p);
    await shot(
      p,
      `concept-${concept}-0`,
      `${concept}: resting composition`,
      'Choreography comparison',
    );
    const stage = await p.locator('.brand-presentation').boundingBox();
    await p.mouse.move(stage.x + stage.width * 0.8, stage.y + stage.height * 0.35);
    await p.waitForTimeout(1200);
    await p.mouse.move(0, 150);
    for (const y of [180, 420, 650, 900]) {
      await scroll(p, y, 140);
      await p.waitForTimeout(1000);
      await shot(
        p,
        `concept-${concept}-${y}`,
        `${concept}: scroll ${y}px`,
        'Choreography comparison',
      );
    }
    await scroll(p, 0, 260);
    await p.waitForTimeout(1500);
    const video = p.video();
    await c.close();
    await video.saveAs(`${directory}/concept-${concept}.webm`);
    recordings.push({
      name: `concept-${concept}.webm`,
      label: `${concept}: slow forward/reverse comparison`,
      kind: 'concept',
    });
    console.log(`Recorded concept ${concept}`);
  }
  for (const [name, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    const c = await browser.newContext({
      viewport: { width, height },
      hasTouch: name === 'mobile',
      recordVideo: { dir: directory, size: { width, height } },
    });
    const p = await c.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    const begin = Date.now();
    await p.goto(origin.origin);
    for (const [delay, label] of [
      [0, 'immediate'],
      [180, 'headline'],
      [300, 'cta'],
      [650, 'graphics'],
    ]) {
      if (delay) await p.waitForTimeout(delay);
      await shot(
        p,
        `${name}-entrance-${label}`,
        `${name}: ${label} entrance frame`,
        'Opening sequence',
      );
    }
    await settled(p);
    const stage = await p.locator('.brand-presentation').boundingBox();
    if (name === 'desktop') {
      await p.mouse.move(stage.x + stage.width * 0.8, stage.y + stage.height * 0.3);
      await p.waitForTimeout(1300);
      await p.mouse.move(0, 150);
      await p.waitForTimeout(900);
    }
    const pageHeight = await p.evaluate(() => document.documentElement.scrollHeight);
    const endY = pageHeight - height;
    const samples = [0];
    for (let y = Math.round(height * 0.58); y < endY; y += Math.round(height * 0.58)) {
      await scroll(p, y, 190);
      samples.push(y);
      await p.waitForTimeout(700);
    }
    await scroll(p, endY, 190);
    samples.push(endY);
    await p.waitForTimeout(2200);
    await shot(
      p,
      `${name}-footer`,
      `Complete ${name} footer and owner credit`,
      'Section transitions and progress',
    );
    await scroll(p, Math.max(0, endY - height * 2), 500);
    await p.waitForTimeout(1000);
    await scroll(p, 0, 750);
    await p.waitForTimeout(1200);
    if (name === 'desktop') await p.locator('.section-rail a[href="#practice"]').click();
    else {
      await p.locator('.mobile-section-disclosure > summary').click();
      await p.waitForTimeout(700);
      await p.locator('.mobile-section-disclosure a[href="#practice"]').click();
    }
    await p.waitForTimeout(1400);
    const row = p.locator('.practice-entry').nth(1);
    await row.scrollIntoViewIfNeeded();
    if (name === 'desktop') {
      await row.hover();
      await p.waitForTimeout(1400);
      await p.mouse.move(0, 150);
      await row.focus();
      await p.waitForTimeout(1400);
    } else {
      await p.locator('.mobile-menu > summary').click();
      await p.waitForTimeout(1000);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(700);
    }
    const video = p.video();
    await c.close();
    await video.saveAs(`${directory}/walkthrough-${name}.webm`);
    recordings.push({
      name: `walkthrough-${name}.webm`,
      label: `${name}: load, pointer/touch, slow complete scroll, reverse, index and services`,
      kind: 'walkthrough',
      samples,
      viewport: height,
      pageHeight,
      endY,
      elapsedMs: Date.now() - begin,
      errors,
    });
    console.log(`Recorded ${name} ${Date.now() - begin}ms`);
  }
  await writeFile(
    `${directory}/manifest.json`,
    JSON.stringify(
      { date: new Date().toISOString(), browser: browser.version(), files, recordings },
      null,
      2,
    ),
  );
}
await browser.close();
const manifest = JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8'));
const groups = [...new Set(manifest.files.map((item) => item.group))];
const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pionexs Phase 06 motion review</title><style>body{margin:0;background:#fff9f7;color:#224d3d;font:16px/1.6 system-ui}main{max-width:1200px;margin:auto;padding:40px 24px}h1{font-size:40px;font-weight:400}h2{margin-top:60px}a{color:inherit}nav{display:flex;flex-wrap:wrap;gap:16px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}figure{margin:0}img{width:100%;height:300px;object-fit:contain;background:#224d3d}video{width:100%;max-height:650px;background:#224d3d}figcaption{padding:8px 0}p{max-width:80ch}</style><main><h1>Pionexs · Phase 06</h1><p>Actual browser captures. Whole-phrase editorial motion, a single demand-rendered original-symbol scene, reversible progress and static alternatives. Desktop drawing extension preserves resting perspective; mobile has no extension. Content and published-claim production gates remain unchanged. Local review only.</p><nav>${groups.map((g, i) => `<a href="#group-${i}">${escape(g)}</a>`).join('')}<a href="#recordings">Recordings</a></nav><h2 id="recordings">Slow walkthroughs and choreography comparisons</h2>${manifest.recordings.map((r) => `<figure><video controls preload="metadata" poster="${r.kind === 'concept' ? r.name.replace('.webm', '-0.png') : r.name.includes('mobile') ? 'opening-390.png' : 'opening-1440.png'}" src="${r.name}"></video><figcaption><a href="${r.name}">${escape(r.label)}</a></figcaption></figure>`).join('')}${groups
  .map(
    (g, i) =>
      `<section id="group-${i}"><h2>${escape(g)}</h2><div class="grid">${manifest.files
        .filter((f) => f.group === g)
        .map(
          (f) =>
            `<figure><a href="${f.name}"><img loading="lazy" src="${f.name}" alt="${escape(f.label)}"></a><figcaption>${escape(f.label)}</figcaption></figure>`,
        )
        .join('')}</div></section>`,
  )
  .join('')}</main></html>`;
await writeFile(`${directory}/index.html`, html);
await writeFile(
  `${directory}/README.txt`,
  `PIONEXS PHASE 06 VISUAL EVIDENCE\nOpen index.html. ${manifest.files.length} original browser PNGs and ${manifest.recordings.length} actual WebM recordings.\nWalkthroughs include loading, slow complete forward scroll, reverse scroll, section navigation and interactions. Concept recordings use guarded local development /dev/motion; final captures use the production-mode homepage.\nBrowser: installed Chrome ${manifest.browser}. Software/browser observations do not establish physical-device GPU, battery, thermal, manual AT or field CWV compliance. Exact screenshot frame elapsed times depend on browser capture overhead.\nAll verified content and owner-directed VelonWeb credit are retained. No reference artwork/private files/source code are included.\n`,
);
console.log(
  `Gallery: ${manifest.files.length} screenshots, ${manifest.recordings.length} recordings`,
);
