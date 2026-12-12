import { chromium, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const phase = process.env.CAPTURE_PHASE ?? 'phase07d';
if (!['phase07d', 'phase08'].includes(phase)) throw Error('Invalid capture phase');
const dir = `artifacts/${phase}/final`;
const manifest = JSON.parse(await readFile(`${dir}/manifest.json`, 'utf8'));
const browser = await chromium.launch({ channel: 'chrome' });
async function shot(page, name, label) {
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${dir}/${name}.png` });
  manifest.files = manifest.files.filter((file) => file.name !== `${name}.png`);
  manifest.files.push({ name: `${name}.png`, label, curated: true });
}
for (const width of [1440, 390]) {
  const page = await browser.newPage({
    viewport: { width, height: width === 390 ? 844 : 1000 },
    hasTouch: width === 390,
  });
  await page.goto('http://127.0.0.1:3100/about/');
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator('.about-values')
    .evaluate((el) =>
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 180, behavior: 'instant' }),
    );
  await shot(page, `about-values-${width}`, `About identity values · ${width}px`);
  await page.goto('http://127.0.0.1:3100/services/');
  await page.evaluate(() => document.fonts.ready);
  for (const id of ['civil', 'criminal', 'administrative']) {
    await page
      .locator(`#${id}`)
      .evaluate((el) =>
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
      );
    await shot(page, `services-${id}-${width}`, `Services ${id} · ${width}px`);
  }
  await page.goto('http://127.0.0.1:3100/');
  await page.evaluate(() => document.fonts.ready);
  await page
    .locator('.practice-index')
    .evaluate((el) =>
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
    );
  await page.locator('.practice-option input').first().focus();
  await page.keyboard.press('ArrowDown');
  await shot(
    page,
    `keyboard-practice-${width}`,
    `Native radio selection and keyboard focus · ${width}px`,
  );
  if (width === 1440) {
    await expect(page.locator('.brand-presentation')).toHaveAttribute(
      'data-scene',
      /ready|unavailable/,
      { timeout: 25000 },
    );
    await page.evaluate(() => {
      const prev = document.querySelector('[data-sculpture-slot=about]').getBoundingClientRect();
      const next = document.querySelector('[data-sculpture-slot=approach]').getBoundingClientRect();
      const middle = (prev.bottom + next.top) / 2 + scrollY - innerHeight * 0.56;
      scrollTo({ top: middle, behavior: 'instant' });
    });
    await shot(
      page,
      'crossing-midpoint',
      'Continuous sculpture crossing · normal viewport midpoint',
    );
    await page.locator('#practice .chapter-copy').evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - innerHeight - 60,
        behavior: 'instant',
      }),
    );
    await expect(page.locator('.floating-return')).toBeVisible();
    await page.locator('.floating-return').focus();
    await expect(page.locator('.floating-return')).toHaveCSS('outline-offset', '-7px');
    await shot(page, 'keyboard-return-1440', 'Floating return focus ring · light chapter surface');
  }
  await page.close();
}
await browser.close();
await writeFile(`${dir}/manifest.json`, JSON.stringify(manifest, null, 2));
