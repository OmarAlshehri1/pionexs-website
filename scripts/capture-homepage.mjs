import { chromium, expect } from '@playwright/test';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';

const origin = new URL(process.env.CAPTURE_ORIGIN ?? 'http://127.0.0.1:3100');
if (
  !['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname) ||
  !['http:', 'https:'].includes(origin.protocol)
)
  throw new Error('Capture only the local homepage preview.');
const directory = 'artifacts/phase05/final';
await mkdir(directory, { recursive: true });
const galleryOnly = process.env.CAPTURE_GALLERY_ONLY === '1';
const previous = galleryOnly
  ? JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8'))
  : undefined;
const files = previous?.files ?? [];
const recordings = previous?.recordings ?? [];
if (!galleryOnly) {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  // Clean section-only crops keep the actual section layout while hiding persistent navigation chrome.
  const sectionCrop = { cleanChrome: true };
  async function capture(target, name, label, options = {}) {
    const { cleanChrome = false, ...screenshotOptions } = options;
    if (cleanChrome)
      await page.evaluate(() => {
        const style = document.createElement('style');
        style.id = 'local-review-chrome';
        style.nonce = document.querySelector('script').nonce;
        style.textContent =
          '.global-header, .mobile-section-index, .section-rail, .skip-link { visibility:hidden !important; }';
        document.head.append(style);
      });
    try {
      await target.screenshot({ path: `${directory}/${name}.png`, ...screenshotOptions });
      files.push({ name: `${name}.png`, label });
    } finally {
      if (cleanChrome)
        await page.evaluate(() => document.getElementById('local-review-chrome')?.remove());
    }
  }
  async function settle(target, webgl = true) {
    await target.evaluate(() => document.fonts.ready);
    if (webgl)
      await expect(target.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
        timeout: 20000,
      });
    await target.waitForTimeout(800);
  }
  const sizes = [
    [1920, 1080],
    [1440, 1000],
    [1280, 720],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [375, 812],
    [320, 740],
  ];
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.goto(origin.origin);
    await settle(page);
    await capture(page, `full-${width}`, `Complete homepage · ${width}px`, { fullPage: true });
    await capture(page, `viewport-${width}`, `Opening viewport · ${width}px`);
  }
  const sections = await page.locator('main > section[id]').evaluateAll((elements) =>
    elements.map((el) => ({
      id: el.id,
      label: el.querySelector('h1,h2')?.textContent.trim() ?? el.id,
    })),
  );
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
    await page.goto(origin.origin);
    await settle(page);
    for (const { id, label } of sections) {
      await page.locator('#' + id).evaluate((el) =>
        window.scrollTo({
          top:
            el.getBoundingClientRect().top +
            scrollY -
            parseFloat(getComputedStyle(el).scrollMarginBlockStart),
          behavior: 'instant',
        }),
      );
      await page.waitForTimeout(180);
      await capture(page, `section-viewport-${id}-${width}`, `${label} · viewport ${width}px`);
      await capture(
        page.locator('#' + id),
        `section-${id}-${width}`,
        `${label} · ${width}px`,
        sectionCrop,
      );
    }
    await capture(
      page.locator('.site-footer'),
      `footer-${width}`,
      `Complete footer · ${width}px`,
      sectionCrop,
    );
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin.origin);
  await settle(page);
  const firstPractice = page.locator('.practice-entry').first();
  await firstPractice.hover();
  await page.waitForTimeout(200);
  await capture(page, 'practice-hover', 'Practice hover state');
  await page.mouse.move(5, 150);
  await firstPractice.focus();
  await capture(page, 'practice-keyboard-focus', 'Practice keyboard focus');
  for (const id of ['about', 'practice', 'process', 'contact']) {
    await page.locator('#' + id).evaluate((el) =>
      window.scrollTo({
        top: el.getBoundingClientRect().top + scrollY - 128,
        behavior: 'instant',
      }),
    );
    await page.waitForTimeout(160);
    await capture(page, `navigation-${id}`, `Desktop section navigation · ${id}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin.origin);
  await settle(page);
  await page.locator('.mobile-section-disclosure > summary').click();
  await capture(page, 'mobile-section-index', 'Expanded native mobile section index');
  await page.keyboard.press('Escape');
  await page.getByLabel('القائمة الرئيسية', { exact: true }).click();
  await page.waitForTimeout(450);
  await capture(page, 'mobile-global-menu', 'Expanded native global menu');
  await page.keyboard.press('Escape');
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(origin.origin);
    await settle(page, false);
    await capture(page, `reduced-motion-${width}`, `Reduced-motion homepage · ${width}px`, {
      fullPage: true,
    });
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const noJS = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 1000 },
  });
  const staticPage = await noJS.newPage();
  await staticPage.goto(origin.origin);
  await settle(staticPage, false);
  await capture(staticPage, 'fallback-nojs-1440', 'Complete homepage without JavaScript', {
    fullPage: true,
  });
  await noJS.close();
  const unsupported = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await unsupported.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (...args) {
      return String(args[0]).startsWith('webgl') ? null : original.apply(this, args);
    };
  });
  const unavailable = await unsupported.newPage();
  await unavailable.goto(origin.origin);
  await expect(unavailable.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    'unavailable',
    { timeout: 10000 },
  );
  await settle(unavailable, false);
  await capture(unavailable, 'fallback-webgl-390', 'Complete mobile homepage without WebGL', {
    fullPage: true,
  });
  await unsupported.close();
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(origin.origin);
  await page.evaluate(() => {
    const style = document.createElement('style');
    style.nonce = document.querySelector('script').nonce;
    style.textContent = 'html {font-size:200%}';
    document.head.append(style);
  });
  await settle(page, false);
  await capture(page, 'enlarged-text-320', '200% text at 320px', { fullPage: true });
  await context.close();
  for (const mobile of [false, true]) {
    const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 };
    const recording = await browser.newContext({
      viewport: size,
      recordVideo: { dir: directory, size },
    });
    const walk = await recording.newPage();
    await walk.goto(origin.origin);
    await settle(walk);
    await walk.waitForTimeout(900);
    if (!mobile) {
      const box = await walk.locator('.brand-presentation').boundingBox();
      await walk.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.25, { steps: 25 });
      await walk.waitForTimeout(500);
      await walk.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.75, { steps: 25 });
      await walk.waitForTimeout(500);
    }
    const samples = [0];
    let last = 0;
    for (let step = 0; step < 60; step++) {
      await walk.mouse.wheel(0, Math.round(size.height * 0.6));
      await walk.waitForTimeout(700);
      const y = await walk.evaluate(() => scrollY);
      samples.push(y);
      if (y - last < 1) break;
      last = y;
      if (
        await walk.evaluate(
          () => scrollY + innerHeight >= document.documentElement.scrollHeight - 2,
        )
      )
        break;
    }
    const dimensions = await walk.evaluate(() => ({
      endY: scrollY,
      pageHeight: document.documentElement.scrollHeight,
      viewport: innerHeight,
    }));
    if (dimensions.endY + dimensions.viewport < dimensions.pageHeight - 2)
      throw new Error('Walkthrough did not reach the complete footer.');
    await walk.waitForTimeout(1100);
    const video = walk.video();
    await recording.close();
    const name = `walkthrough-${mobile ? 'mobile' : 'desktop'}.webm`;
    if (video) await rename(await video.path(), `${directory}/${name}`);
    recordings.push({ name, mobile, samples, ...dimensions });
  }
  await browser.close();
}
const escape = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const groups = [
  ['full-pages', 'Complete pages · all nine widths', (name) => name.startsWith('full-')],
  ['openings', 'Opening viewports · all nine widths', (name) => name.startsWith('viewport-')],
  [
    'desktop-sections',
    'Desktop sections',
    (name) => /^(section-|footer-).*-1440\.png$/.test(name) || name === 'footer-1440.png',
  ],
  [
    'mobile-sections',
    'Mobile sections',
    (name) => /^(section-|footer-).*-390\.png$/.test(name) || name === 'footer-390.png',
  ],
  [
    'interactions',
    'Navigation and service interactions',
    (name) => /^(navigation-|practice-|mobile-)/.test(name),
  ],
  [
    'alternatives',
    'Reduced motion, fallbacks and enlarged text',
    (name) => /^(reduced-|fallback-|enlarged-)/.test(name),
  ],
];
const figures = groups
  .map(
    ([id, title, match]) =>
      `<section id="${id}"><h2>${title}</h2><div class="gallery">${files
        .filter(({ name }) => match(name))
        .map(
          ({ name, label }) =>
            `<figure><a href="${name}"><img loading="lazy" src="${name}" alt="${escape(label)}"></a><figcaption dir="auto">${escape(label)} · <a href="${name}">full size</a></figcaption></figure>`,
        )
        .join('')}</div></section>`,
  )
  .join('');
const contents = `<nav aria-label="Review groups"><a href="#recordings">Complete walkthroughs</a>${groups.map(([id, title]) => `<a href="#${id}">${title}</a>`).join('')}</nav>`;
const videos = recordings
  .map(
    ({ name, mobile }) =>
      `<figure><video controls preload="metadata" src="${name}"></video><figcaption>${mobile ? 'Mobile' : 'Desktop'} complete walkthrough · <a href="${name}">video file</a></figcaption></figure>`,
  )
  .join('');
await writeFile(
  `${directory}/index.html`,
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIONEERS · Phase 05 visual review</title><style>body{margin:clamp(20px,4vw,60px);font:16px/1.6 system-ui;background:#fff9f7;color:#224d3d}h1{font-weight:400;font-size:clamp(28px,4vw,56px)}a{color:inherit}section{margin-block:48px}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:32px}nav{display:flex;flex-wrap:wrap;gap:12px 24px}figure{margin:0;min-width:0}img,video{display:block;max-width:100%;max-height:620px;object-fit:contain;object-position:top}figcaption{padding:12px 0;border-bottom:1px solid #224d3d}</style><h1>PIONEERS — Phase 05</h1><p>Complete local homepage · owner visual review. Actual Chromium captures; software renderer. <a href="README.txt">Review notes</a></p>${contents}<main><section id="recordings"><h2>Complete walkthroughs</h2><div class="gallery">${videos}</div></section>${figures}</main></html>`,
);
await writeFile(
  `${directory}/manifest.json`,
  JSON.stringify({ origin: origin.origin, browser: 'Chromium', files, recordings }, null, 2),
);
await writeFile(
  `${directory}/README.txt`,
  'PIONEERS / PIONEXS — Phase 05 visual evidence\n\nOpen index.html to browse all screenshots and complete desktop/mobile walkthrough recordings. Click a screenshot for its original full size. Section-only crops hide persistent navigation chrome; full-page and viewport captures preserve the actual navigation. Full-page captures cover all nine approved widths; section, navigation, hover/focus, enlarged-text, no-JavaScript, unavailable-WebGL and reduced-motion states are included.\n\nAll images and recordings are actual local browser captures, not mockups. Chromium uses software SwiftShader; physical GPU/mobile/battery/thermal and field Core Web Vitals are not established. The homepage remains a noindex local preview. Phase 06 requires owner visual approval. Published statistics/contact/service claims retain production confirmation gates.\n',
);
console.log(
  `Captured ${files.length} screenshot states and two complete recordings in ${directory}.`,
);
