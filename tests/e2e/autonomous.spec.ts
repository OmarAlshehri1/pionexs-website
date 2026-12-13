import { test, expect, type Page } from '@playwright/test';
async function scene(page: Page) {
  await page.goto('/');
  await expect(page.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /ready|unavailable/,
    { timeout: 25000 },
  );
  return (await page.locator('.brand-presentation').getAttribute('data-scene')) === 'ready';
}
const canvasData = (page: Page) => page.locator('canvas').evaluate((el) => ({ ...el.dataset }));

test('autonomous float and studio lights change without input at a bounded frame cadence', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  if (!(await scene(page))) return;
  const a = await canvasData(page);
  await page.waitForTimeout(1800);
  const b = await canvasData(page);
  expect(b.idlePose).not.toBe(a.idlePose);
  expect(b.lightPose).not.toBe(a.lightPose);
  expect(b.pointer).toBe('0.000,0.000');
  expect(b.scrollPose).toBe(a.scrollPose);
  const frames = Number(b.frames) - Number(a.frames);
  expect(frames).toBeGreaterThan(3);
  expect(frames).toBeLessThanOrEqual(80);
  await expect(page.locator('canvas')).toHaveCount(1);
});

test('keyboard pause freezes persistent motion and lighting, survives reload, and resumes smoothly', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  if (!(await scene(page))) return;
  const control = page.locator('.scene-motion-control');
  await page.locator('.footer-preferences > summary').click();
  await control.focus();
  await page.keyboard.press('Enter');
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await page.mouse.move(5, 130);
  await page.waitForTimeout(2000);
  // Navigation/pointer settling is independent of the paused autonomous clock.
  await expect
    .poll(async () => {
      const before = (await canvasData(page)).frames;
      await page.waitForTimeout(250);
      return (await canvasData(page)).frames === before;
    })
    .toBe(true);
  const a = await canvasData(page);
  await page.mouse.move(5, 130);
  await page.mouse.move(6, 135);
  await page.waitForTimeout(500);
  const b = await canvasData(page);
  expect(b.frames).toBe(a.frames);
  expect(b.idlePose).toBe(a.idlePose);
  expect(b.lightPose).toBe(a.lightPose);
  await page.reload();
  await expect(control).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
    timeout: 25000,
  });
  await page.locator('.footer-preferences > summary').click();
  await control.focus();
  await page.keyboard.press('Enter');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(control).toHaveAttribute('aria-pressed', 'false');
  const before = await canvasData(page);
  await page.waitForTimeout(700);
  expect((await canvasData(page)).idlePose).not.toBe(before.idlePose);
});

test('scroll, pointer and autonomous layers retain independent state and never obstruct links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  if (!(await scene(page))) return;
  await page.locator('#about .chapter-copy').scrollIntoViewIfNeeded();
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-chapter', 'about');
  const stage = (await page.locator('.journey-layer').boundingBox())!;
  await page.mouse.move(stage.x + stage.width * 0.75, stage.y + stage.height * 0.35);
  await expect.poll(async () => (await canvasData(page)).pointer).not.toBe('0.000,0.000');
  const before = await canvasData(page);
  await page.evaluate(() => scrollBy({ top: 60, behavior: 'instant' }));
  await page.waitForTimeout(100);
  const after = await canvasData(page);
  expect(after.pointer).toBe(before.pointer);
  expect(after.scrollPose).not.toBe(before.scrollPose);
  await page.mouse.move(5, 130);
  await expect.poll(async () => (await canvasData(page)).pointer).toBe('0.000,0.000');
  await expect(page.locator('.journey-layer')).toHaveCSS('pointer-events', 'none');
  await expect(page.locator('.company-copy a')).toHaveAttribute('href', '/about/');
});

test('reduced motion overrides autonomous motion and the pause control without importing graphics', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.scene-motion-control')).toBeDisabled();
  await expect(page.locator('.home-journey')).toHaveAttribute('data-autonomous', 'reduced');
  await page.waitForTimeout(1100);
  expect(await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length)).toBe(
    0,
  );
  await expect(page.locator('[data-sculpture-slot=about] .brand-symbol')).toBeVisible();
});

test('mobile uses lighter motion and suspends its offscreen frame without losing touch controls', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  if (!(await scene(page))) return;
  await expect(page.locator('.global-header .scene-motion-control')).toHaveCount(0);
  await page.locator('.mobile-menu > summary').click();
  await expect(page.locator('.mobile-menu')).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(page.locator('canvas')).toHaveAttribute('data-quality', /low/);
  await expect.poll(async () => Number((await canvasData(page)).cadence)).toBeLessThanOrEqual(18);
  await page.evaluate(() =>
    scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
  );
  await page.waitForTimeout(800);
  const box = (await page.locator('.journey-layer').boundingBox())!;
  expect(box.y + box.height).toBeLessThan(0);
  const a = await canvasData(page);
  await page.waitForTimeout(500);
  expect((await canvasData(page)).frames).toBe(a.frames);
  await page.locator('[data-sculpture-slot=about]').scrollIntoViewIfNeeded();
  await expect.poll(async () => (await canvasData(page)).frames).not.toBe(a.frames);
});
