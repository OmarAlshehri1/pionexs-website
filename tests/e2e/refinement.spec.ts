import { test, expect } from '@playwright/test';
import { routes } from '@/config/routes';

for (const id of ['home', 'about', 'services', 'contact', 'terms', 'privacy'] as const) {
  test(`${id}: delayed floating return and compact footer preference`, async ({ page }) => {
    if (id === 'contact') await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(routes[id].ar);
    const arrow = page.getByRole('link', { name: 'العودة إلى البداية', exact: true });
    await expect(page.locator('.floating-return')).toBeHidden();
    await expect(page.locator('.footer-identity,.global-header button')).toHaveCount(0);
    await page.evaluate(() =>
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
    );
    await expect(arrow).toBeVisible();
    const box = (await arrow.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
    await arrow.focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(400);
    await page.locator('.footer-preferences > summary').click();
    await expect(page.locator('.scene-motion-control')).toBeVisible();
    await expect(page.locator('.scene-motion-control')).toBeDisabled();
  });
}

test('secondary route scenes release the previous context and Services reacts to native selection', async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/about/');
  const stage = page.locator('.brand-presentation');
  await expect(stage).toHaveAttribute('data-scene', /ready|unavailable/, { timeout: 25000 });
  if ((await stage.getAttribute('data-scene')) !== 'ready') return;
  for (const id of ['services', 'contact', 'home', 'about'] as const) {
    const previous = await page.locator('canvas').elementHandle();
    await page.locator(`.desktop-global-navigation a[href="${routes[id].ar}"]`).click();
    await expect(stage).toHaveAttribute('data-scene-profile', id);
    await expect(stage).toHaveAttribute('data-scene', 'ready', { timeout: 25000 });
    await expect(page.locator('canvas')).toHaveCount(1);
    expect(
      await previous!.evaluate((el: HTMLCanvasElement) => el.getContext('webgl2')?.isContextLost()),
    ).toBe(true);
    await previous!.dispose();
    if (id === 'services') {
      await page.locator('.footer-preferences > summary').click();
      await page.locator('.scene-motion-control').click();
      await page.locator('.practice-option label').first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200);
      const before = await page.locator('canvas').getAttribute('data-pose');
      await page.locator('.practice-option label').last().click();
      await expect(page.locator('canvas')).not.toHaveAttribute('data-pose', before!);
      await expect(
        page.locator('.practice-panel:visible').getByRole('heading', { level: 2 }),
      ).toHaveText('الوصايا والتركات والأحوال الشخصية');
    }
  }
});

for (const id of ['terms', 'privacy'] as const) {
  test(`${id}: simplified sculpture settles and keeps the document readable`, async ({ page }) => {
    await page.goto(routes[id].ar);
    const stage = page.locator('.brand-presentation');
    await expect(stage).toHaveAttribute('data-scene', /ready|unavailable/, { timeout: 25000 });
    if ((await stage.getAttribute('data-scene')) !== 'ready') return;
    await expect(page.locator('canvas')).toHaveAttribute('data-quality', 'low');
    await page.waitForTimeout(2500);
    const frames = await page.locator('canvas').getAttribute('data-frames');
    await page.waitForTimeout(700);
    await expect(page.locator('canvas')).toHaveAttribute('data-frames', frames!);
    await expect(page.locator('.legal-introduction')).toBeVisible();
  });
}

test('floating return clears reading text and contact targets on narrow pages', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of ['home', 'about', 'services', 'contact', 'terms', 'privacy'] as const) {
    await page.goto(routes[id].ar);
    await page.evaluate(() => document.fonts.ready);
    for (const fraction of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate(
        (fraction) =>
          scrollTo({
            top: (document.documentElement.scrollHeight - innerHeight) * fraction,
            behavior: 'instant',
          }),
        fraction,
      );
      await page.waitForTimeout(50);
      const overlaps = await page.locator('.floating-return').evaluate((arrow) => {
        if (!arrow.checkVisibility()) return [];
        const a = arrow.getBoundingClientRect();
        return Array.from(
          document.querySelectorAll(
            'main p,main h1,main h2,main h3,main a,main li,main dt,main dd,main label,footer p,footer h2,footer address,footer a:not(.floating-return),footer summary,footer button',
          ),
        )
          .filter((el) => {
            if (!el.checkVisibility()) return false;
            const b = el.getBoundingClientRect();
            return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          })
          .map((el) => el.textContent);
      });
      expect(overlaps, `${id} at ${fraction}`).toEqual([]);
    }
  }
});

test('secondary sculpture frames clear all reading fields while scrolling', async ({ page }) => {
  test.setTimeout(60000);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() =>
      null) as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const id of ['about', 'services', 'contact', 'terms', 'privacy'] as const) {
      await page.goto(routes[id].ar);
      await page.evaluate(() => document.fonts.ready);
      const collisions = await page.evaluate(async () => {
        const stages = Array.from(
          document.querySelectorAll('.sculpture-viewport, .sculpture-stage .brand-symbol'),
        );
        const reading = Array.from(
          document.querySelectorAll('main h1,main h2,main h3,main p,main a,main li,main label'),
        );
        const errors: string[] = [];
        for (let y = 0; y < 1800; y += 180) {
          scrollTo({ top: y, behavior: 'instant' });
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
          for (const stage of stages) {
            const a = stage.getBoundingClientRect();
            if (a.bottom <= 112 || a.top >= innerHeight) continue;
            for (const el of reading) {
              if (!el.checkVisibility()) continue;
              const b = el.getBoundingClientRect();
              if (
                b.bottom > 112 &&
                b.top < innerHeight &&
                a.left < b.right - 1 &&
                a.right > b.left + 1 &&
                a.top < b.bottom - 1 &&
                a.bottom > b.top + 1
              )
                errors.push(`${y}: ${el.textContent?.slice(0, 30)}`);
            }
          }
        }
        return errors;
      });
      expect(collisions, `${id} ${width}px`).toEqual([]);
    }
  }
});
