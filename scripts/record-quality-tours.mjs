import { chromium, expect } from '@playwright/test';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
const dir = 'artifacts/phase07d/tours';
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const scope = process.env.TOUR_ROUTES?.split(',');
const prior = scope ? JSON.parse(await readFile(`${dir}/manifest.json`, 'utf8')) : null;
const recordings =
  prior?.recordings.filter((row) => !scope.some((id) => row.name.startsWith(`${id}-`))) ?? [];
for (const [id, path, width, height] of [
  ['home', '/', 1440, 1000],
  ['home', '/', 390, 844],
  ['about', '/about/', 1440, 1000],
  ['services', '/services/', 1440, 1000],
  ['contact', '/contact/', 1440, 1000],
]) {
  if (scope && !scope.includes(id)) continue;
  const context = await browser.newContext({
    viewport: { width, height },
    recordVideo: { dir, size: { width, height } },
  });
  const page = await context.newPage();
  const video = page.video();
  const started = Date.now();
  await page.goto(`http://127.0.0.1:3100${path}`);
  await page.evaluate(() => document.fonts.ready);
  if (id === 'home' || id === 'services') {
    await expect(page.locator('.practice-panel:visible')).toHaveCount(1);
    await expect(page.locator('.practice-option input').first()).toHaveCSS('opacity', '0');
  }
  await expect(page.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /ready|unavailable/,
    { timeout: 25000 },
  );
  await page.waitForTimeout(3000);
  async function travel(target, speed = 350) {
    await page.evaluate(
      async ({ target, speed }) => {
        const from = scrollY;
        const to = Math.max(
          0,
          Math.min(target, document.documentElement.scrollHeight - innerHeight),
        );
        const duration = Math.max(800, (Math.abs(to - from) / speed) * 1000);
        const start = performance.now();
        await new Promise((resolve) => {
          const tick = () => {
            const t = Math.min(1, (performance.now() - start) / duration);
            scrollTo({ top: from + (to - from) * t, behavior: 'instant' });
            if (t < 1) requestAnimationFrame(tick);
            else resolve();
          };
          requestAnimationFrame(tick);
        });
      },
      { target, speed },
    );
  }
  const selectors =
    id === 'home'
      ? [
          '#about .chapter-copy',
          '#approach .chapter-copy',
          '#practice .chapter-copy',
          '#process .chapter-copy',
          '#contact .chapter-copy',
        ]
      : id === 'about'
        ? ['#profile', '#founders', '#team', '#alliances']
        : id === 'services'
          ? [
              '.practice-index',
              '#commercial',
              '#civil',
              '#criminal',
              '#administrative',
              '#medical',
              '#personal',
            ]
          : ['#office'];
  for (const selector of selectors) {
    const top = await page
      .locator(selector)
      .evaluate((el) => el.getBoundingClientRect().top + scrollY - 140);
    await travel(top);
    await page.waitForTimeout(1700);
    if (selector === '.practice-index')
      for (const i of [4, 5, 0]) {
        await page.locator('.practice-option label').nth(i).click();
        await page.waitForTimeout(1400);
      }
  }
  await travel(await page.evaluate(() => document.documentElement.scrollHeight));
  await page.waitForTimeout(2200);
  if (id === 'home') {
    await page.locator('.footer-preferences > summary').click();
    await page.locator('.scene-motion-control').click();
    await page.waitForTimeout(1500);
    await travel(0, 650);
    await page.waitForTimeout(1500);
  }
  await context.close();
  const name = `${id}-${width}.webm`;
  await rename(await video.path(), `${dir}/${name}`);
  recordings.push({
    name,
    label: `${id} walkthrough · ${width} × ${height}`,
    seconds: (Date.now() - started) / 1000,
  });
  console.log(recordings.at(-1));
}
await writeFile(
  `${dir}/manifest.json`,
  JSON.stringify({ browser: browser.version(), recordings }, null, 2),
);
await browser.close();
