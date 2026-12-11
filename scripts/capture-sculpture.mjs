import { chromium, expect } from '@playwright/test';
import { mkdir, rename } from 'node:fs/promises';

function localOrigin(value) {
  const origin = new URL(value);
  if (!['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname))
    throw new Error('Capture local previews only.');
  return origin.origin;
}
const origin = localOrigin(process.env.CAPTURE_ORIGIN ?? 'http://127.0.0.1:3100');
const reviewOrigin = localOrigin(process.env.CAPTURE_REVIEW_ORIGIN ?? 'http://127.0.0.1:3000');
const directory = 'artifacts/phase04/final';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
async function settle(target, scene = true) {
  await target.evaluate(() => document.fonts.ready);
  if (scene)
    await expect(target.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 20000,
    });
  await target.waitForTimeout(950);
}
for (const [width, height] of [
  [1920, 1080],
  [1440, 1000],
  [1280, 720],
  [768, 1024],
  [390, 844],
  [320, 740],
]) {
  await page.setViewportSize({ width, height });
  await page.goto(origin);
  await settle(page);
  await page.screenshot({ path: `${directory}/opening-${width}.png`, fullPage: true });
  await page.screenshot({ path: `${directory}/viewport-${width}.png` });
}
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(origin);
await settle(page);
await page
  .locator('.brand-presentation')
  .screenshot({ path: `${directory}/sculpture-closeup.png` });
const stage = await page.locator('.brand-presentation').boundingBox();
for (const [name, x, y] of [
  ['upper', 0.9, 0.15],
  ['lower', 0.15, 0.85],
]) {
  await page.mouse.move(stage.x + stage.width * x, stage.y + stage.height * y, { steps: 30 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${directory}/pointer-${name}.png` });
}
await page.mouse.move(5, 150);
await page.evaluate(() => window.scrollTo({ top: 400, behavior: 'instant' }));
await page.waitForTimeout(900);
await page.screenshot({ path: `${directory}/introductory-scroll.png` });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.goto(origin);
await settle(page, false);
await page.screenshot({ path: `${directory}/reduced-motion.png` });
await page.emulateMedia({ reducedMotion: 'no-preference' });
const fallbackContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1440, height: 1000 },
});
const fallback = await fallbackContext.newPage();
await fallback.goto(origin);
await settle(fallback, false);
await fallback.screenshot({ path: `${directory}/svg-fallback.png` });
await fallbackContext.close();
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin);
await settle(page);
await page.getByLabel('القائمة الرئيسية', { exact: true }).click();
await page.waitForTimeout(450);
await page.screenshot({ path: `${directory}/mobile-menu.png` });
for (const pass of ['geometry', 'materials', 'lighting', 'camera', 'fidelity']) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${reviewOrigin}/dev/sculpture/?pass=${pass}`);
  await expect(page.locator('.brand-presentation[data-scene=ready]')).toHaveCount(3, {
    timeout: 20000,
  });
  await page.waitForTimeout(950);
  await page.locator('main').screenshot({ path: `${directory}/comparison-${pass}.png` });
}
await page.close();
for (const mobile of [false, true]) {
  const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 };
  const context = await browser.newContext({
    viewport: size,
    recordVideo: { dir: directory, size },
  });
  const walk = await context.newPage();
  await walk.goto(origin);
  await settle(walk);
  if (!mobile) {
    const box = await walk.locator('.brand-presentation').boundingBox();
    for (const [x, y] of [
      [0.1, 0.2],
      [0.9, 0.7],
      [0.5, 0.5],
    ]) {
      await walk.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps: 50 });
      await walk.waitForTimeout(650);
    }
    await walk.mouse.move(5, 150, { steps: 20 });
    await walk.waitForTimeout(650);
  }
  await walk.mouse.wheel(0, mobile ? 450 : 300);
  await walk.waitForTimeout(1400);
  await walk.mouse.wheel(0, 700);
  await walk.waitForTimeout(1200);
  await walk.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
  await walk.waitForTimeout(1400);
  if (mobile) {
    await walk.getByLabel('القائمة الرئيسية', { exact: true }).click();
    await walk.waitForTimeout(1000);
    await walk.keyboard.press('Escape');
    await walk.waitForTimeout(500);
  }
  const video = walk.video();
  await context.close();
  if (video)
    await rename(
      await video.path(),
      `${directory}/walkthrough-${mobile ? 'mobile' : 'desktop'}.webm`,
    );
}
await browser.close();
console.log(`Rendered screenshots, comparisons and two walkthroughs saved in ${directory}.`);
