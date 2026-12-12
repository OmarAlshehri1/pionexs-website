import { chromium, expect } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const phase = process.env.CAPTURE_PHASE ?? 'phase07d';
if (!['phase07d', 'phase08'].includes(phase)) throw Error('Invalid capture phase');
const directory = `artifacts/${phase}/final`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const routes = [
  ['home', '/'],
  ['about', '/about/'],
  ['services', '/services/'],
  ['contact', '/contact/'],
  ['terms', '/1الشروط-والأحكام/'],
  ['privacy', '/1سياسة-الخصوصية/'],
];
const sizes = [
  [1440, 1000],
  [390, 844],
  [768, 1024],
  [320, 740],
  [375, 812],
  [430, 932],
  [1024, 768],
  [1280, 720],
  [1920, 1080],
];
const scope = process.env.CAPTURE_ROUTES?.split(',');
const prior = scope ? JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8')) : null;
const manifest = {
  browser: browser.version(),
  files: prior?.files ?? [],
  errors: [],
  overflows: [],
};
async function shot(page, name, label, curated = true) {
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${directory}/${name}.png` });
  manifest.files = manifest.files.filter((file) => file.name !== `${name}.png`);
  manifest.files.push({ name: `${name}.png`, label, curated });
}
async function position(page, target) {
  await page
    .locator(target)
    .first()
    .evaluate((el) =>
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
    );
}
async function ready(page) {
  await page.evaluate(() => document.fonts.ready);
  if (await page.locator('.practice-index').count()) {
    await expect(page.locator('.practice-panel:visible')).toHaveCount(1);
    await expect(page.locator('.practice-option input').first()).toHaveCSS('opacity', '0');
  }
  const box = await page.locator('.brand-presentation').boundingBox();
  if (box && box.y < (await page.evaluate(() => innerHeight)) + 80)
    await expect(page.locator('.brand-presentation')).toHaveAttribute(
      'data-scene',
      /ready|unavailable/,
      { timeout: 25000 },
    );
}
for (const [width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (error) => manifest.errors.push(error.message));
  for (const [id, path] of routes) {
    if (scope && !scope.includes(id)) continue;
    const response = await page.goto(`http://127.0.0.1:3100${path}`);
    if (response.status() !== 200) throw Error(`Unexpected status ${id}`);
    await ready(page);
    await shot(
      page,
      `${id}-${width}`,
      `${id} opening · ${width} × ${height}`,
      [1440, 390, 768].includes(width),
    );
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1))
      manifest.overflows.push({ id, width });
    if (id === 'home') {
      for (const section of [1440, 390, 768].includes(width)
        ? ['about', 'approach', 'practice', 'process', 'contact']
        : ['approach']) {
        await position(page, `#${section} .chapter-copy`);
        await shot(
          page,
          `home-${section}-${width}`,
          `Home ${section} · ${width}px`,
          [1440, 390].includes(width),
        );
      }
    }
    if ([1440, 390].includes(width)) {
      const selectors =
        id === 'about'
          ? ['#founders', '#team', '#alliances']
          : id === 'services'
            ? ['#commercial', '#medical', '#personal']
            : id === 'contact'
              ? ['#office']
              : id === 'terms' || id === 'privacy'
                ? ['.legal-section']
                : [];
      for (const selector of selectors) {
        await position(page, selector);
        await shot(
          page,
          `${id}-${selector.replace(/[.#]/g, '')}-${width}`,
          `${id} ${selector} · ${width}px`,
        );
      }
      if (id === 'services') {
        for (const index of [1, 4, 5]) {
          await page.locator('.practice-option label').nth(index).click();
          await position(page, '.practice-index');
          await shot(
            page,
            `services-choice-${index + 1}-${width}`,
            `Service selection ${index + 1} · ${width}px`,
            index === 4,
          );
        }
      }
      if (id === 'home') {
        await page
          .locator('.site-footer')
          .evaluate((el) =>
            scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
          );
        await shot(page, `footer-${width}`, `Compact footer and floating return · ${width}px`);
        await page.locator('.footer-preferences > summary').click();
        await shot(
          page,
          `preference-${width}`,
          `Keyboard accessible motion preference · ${width}px`,
        );
      }
    }
  }
  await page.close();
}
for (const [label, settings, initialization] of [
  ['reduced-motion', { reducedMotion: 'reduce' }, null],
  ['no-javascript', { javaScriptEnabled: false }, null],
  [
    'no-webgl',
    {},
    () => {
      HTMLCanvasElement.prototype.getContext = () => null;
    },
  ],
]) {
  const page = await browser.newPage({ ...settings, viewport: { width: 390, height: 844 } });
  if (initialization) await page.addInitScript(initialization);
  await page.goto('http://127.0.0.1:3100');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1700);
  await shot(page, `fallback-${label}`, `Fallback · ${label}`);
  await page.close();
}
for (const [width, height] of [
  [844, 390],
  [1280, 600],
  [900, 900],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto('http://127.0.0.1:3100');
  await ready(page);
  await shot(
    page,
    `stress-${width}-${height}`,
    `Intermediate / short layout · ${width} × ${height}`,
  );
  await page
    .locator('.mobile-menu > summary')
    .click({ force: true })
    .catch(() => {});
  await shot(page, `menu-${width}-${height}`, `Native menu · ${width} × ${height}`, width < 1120);
  await page.close();
}
const zoom = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
});
await zoom.goto('http://127.0.0.1:3100');
await zoom.evaluate(() => {
  const s = document.createElement('style');
  s.nonce = document.querySelector('script[nonce]').nonce;
  s.textContent = 'html{zoom:2}';
  document.head.append(s);
});
await position(zoom, '#approach .chapter-copy');
await shot(
  zoom,
  'zoom-200-statistics',
  'CSS zoom 200% · statistics (not native browser toolbar zoom)',
);
await zoom.close();
await writeFile(`${directory}/manifest.json`, JSON.stringify(manifest, null, 2));
await browser.close();
console.log(
  JSON.stringify({
    files: manifest.files.length,
    errors: manifest.errors,
    overflows: manifest.overflows,
  }),
);
