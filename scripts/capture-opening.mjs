import { chromium } from '@playwright/test';
import { mkdir, rename } from 'node:fs/promises';

const origin = new URL(process.env.CAPTURE_ORIGIN ?? 'http://127.0.0.1:3100');
if (!['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname)) {
  throw new Error(
    'Capture only the local project preview; reference artwork must stay outside project artifacts.',
  );
}
const directory = 'artifacts/phase03/final';
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
const settle = async () => {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(850);
};

for (const [width, height] of [
  [1920, 1080],
  [1440, 1000],
  [1280, 720],
  [768, 1024],
  [390, 844],
  [320, 740],
]) {
  await page.setViewportSize({ width, height });
  await page.goto(origin.href);
  await settle();
  await page.screenshot({ path: `${directory}/opening-${width}.png`, fullPage: true });
  if (width === 1440) await page.screenshot({ path: `${directory}/opening-1440-viewport.png` });
}

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin.href);
await settle();
await page.getByLabel('القائمة الرئيسية', { exact: true }).click();
await page.waitForTimeout(450);
await page.screenshot({ path: `${directory}/mobile-menu-open.png` });
await page.keyboard.press('Escape');
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(origin.href);
await settle();
await page
  .getByRole('navigation', { name: 'التنقل الرئيسي', exact: true })
  .getByRole('link', { name: 'نبذة عنا', exact: true })
  .hover();
await page.waitForTimeout(450);
await page.screenshot({ path: `${directory}/header-hover.png` });
await page
  .getByRole('navigation', { name: 'أقسام الصفحة', exact: true })
  .getByRole('link', { name: /تواصل معنا/ })
  .click();
await page.waitForTimeout(900);
await page.screenshot({ path: `${directory}/section-contact-active.png` });
await page.emulateMedia({ reducedMotion: 'reduce' });
await page.goto(origin.href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${directory}/reduced-motion.png` });
await page.close();

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  recordVideo: { dir: directory, size: { width: 1440, height: 1000 } },
});
const walkthrough = await context.newPage();
await walkthrough.goto(origin.href);
await walkthrough.evaluate(() => document.fonts.ready);
await walkthrough.waitForTimeout(1600);
await walkthrough
  .getByRole('navigation', { name: 'التنقل الرئيسي', exact: true })
  .getByRole('link', { name: 'نبذة عنا', exact: true })
  .hover();
await walkthrough.waitForTimeout(700);
await walkthrough
  .getByRole('navigation', { name: 'أقسام الصفحة', exact: true })
  .getByRole('link', { name: /تواصل معنا/ })
  .click();
await walkthrough.waitForTimeout(1500);
await walkthrough
  .getByRole('navigation', { name: 'أقسام الصفحة', exact: true })
  .getByRole('link', { name: /الرئيسية/ })
  .click();
await walkthrough.waitForTimeout(1200);
await walkthrough.setViewportSize({ width: 390, height: 844 });
await walkthrough.waitForTimeout(800);
await walkthrough.getByLabel('القائمة الرئيسية', { exact: true }).click();
await walkthrough.waitForTimeout(1400);
await walkthrough.keyboard.press('Escape');
await walkthrough.waitForTimeout(900);
const video = walkthrough.video();
await context.close();
if (video) await rename(await video.path(), `${directory}/walkthrough.webm`);
await browser.close();
console.log(`Captured six widths, interaction states and walkthrough in ${directory}.`);
