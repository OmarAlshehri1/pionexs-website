import { test, expect } from '@playwright/test';
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

test('single scene travels reversibly through six reserved compositions at all nine widths', async ({
  page,
}) => {
  test.setTimeout(180000);
  await page.goto('/');
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(page.locator('.home-journey')).toHaveAttribute(
      'data-journey',
      width < 768 ? 'mobile' : 'desktop',
    );
    await expect(page.locator('canvas')).toHaveCount(1);
    const positions: number[] = [];
    for (const id of [
      'introduction',
      'about',
      'approach',
      'practice',
      'process',
      'contact',
      'process',
      'about',
      'introduction',
    ]) {
      await page.locator(`[data-sculpture-slot=${id}]`).evaluate((el) =>
        scrollTo({
          top:
            el.getBoundingClientRect().top +
            scrollY +
            el.getBoundingClientRect().height / 2 -
            innerHeight * 0.56,
          behavior: 'instant',
        }),
      );
      await expect(page.locator('.brand-presentation')).toHaveAttribute('data-chapter', id);
      // The approved cinematic choreography intentionally settles over roughly 1.5s.
      await expect(page.locator('.brand-presentation')).toHaveAttribute(
        'data-journey-transition',
        'settled',
        { timeout: 3000 },
      );
      const box = (await page.locator('.journey-layer').boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(-1);
      expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
      positions.push(box.x);
      const collisions = await page.evaluate(() => {
        const a = document.querySelector('.journey-layer')!.getBoundingClientRect();
        return Array.from(
          document.querySelectorAll(
            '.chapter-copy h2,.chapter-copy h3,.chapter-copy p,.chapter-copy a,.chapter-copy summary,.chapter-copy label,.statistic dt,.company-values li,.statistic dd,.hero-title-group,.hero-details',
          ),
        )
          .filter((el) => {
            if (!el.checkVisibility()) return false;
            const c = el.getBoundingClientRect();
            return (
              c.bottom > 112 &&
              c.top < innerHeight &&
              a.right > c.left + 1 &&
              a.left < c.right - 1 &&
              a.bottom > c.top + 1 &&
              a.top < c.bottom - 1
            );
          })
          .map((el) => el.textContent);
      });
      expect(collisions).toEqual([]);
    }
    if (width >= 768)
      expect(Math.max(...positions) - Math.min(...positions)).toBeGreaterThan(width * 0.35);
  }
});

test('direct fragment, disclosure resize, route return and enlarged text keep scene anchors current', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#practice');
  const presentation = page.locator('.brand-presentation');
  // The native fragment scroll and font measurement precede the intentional scene transition.
  await expect(presentation).toHaveAttribute('data-journey-target', 'practice');
  await expect(presentation).toHaveAttribute('data-chapter', 'practice');
  await expect(presentation).toHaveAttribute('data-journey-transition', 'settled');
  await page.locator('.practice-option label').last().click();
  await page.locator('#contact .chapter-copy').scrollIntoViewIfNeeded();
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-chapter', 'contact');
  await page.locator('.desktop-global-navigation a[href="/about/"]').click();
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene-profile', 'about');
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.goBack();
  await expect(page.locator('canvas')).toHaveCount(1);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('.home-journey')).toHaveAttribute('data-journey', 'mobile');
  await expect(page.locator('.home-opening [style]')).toHaveCount(0);
});

test('static homepage symbols stay inside reserved slots without JavaScript', async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    const escaping = await page.locator('.sculpture-slot').evaluateAll((slots) =>
      slots
        .filter((slot) => {
          const parent = slot.getBoundingClientRect();
          const mark = slot.querySelector('img')!.getBoundingClientRect();
          return (
            mark.top < parent.top - 1 ||
            mark.bottom > parent.bottom + 1 ||
            mark.left < parent.left - 1 ||
            mark.right > parent.right + 1
          );
        })
        .map((slot) => slot.getAttribute('data-sculpture-slot')),
    );
    expect(escaping).toEqual([]);
  }
  await context.close();
});

// A fixed decorative layer used to lag one compositor scroll frame and cross hero copy.
// Verify the observable world position before any animation frame can repair it.
test('native scroll moves the sculpture with its document before JavaScript can paint', async ({
  page,
}) => {
  for (const locale of ['ar', 'en'])
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(locale === 'ar' ? '/' : '/en/');
      await expect(page.locator('.brand-presentation')).toHaveAttribute(
        'data-scene',
        /ready|unavailable/,
        { timeout: 25000 },
      );
      await expect(page.locator('.brand-presentation')).toHaveAttribute(
        'data-journey-transition',
        'settled',
        { timeout: 4000 },
      );
      const observations = await page.evaluate(() => {
        const layer = document.querySelector('.journey-layer')!;
        const before = layer.getBoundingClientRect().top + scrollY;
        return [350, 700, 200, 0].map((top) => {
          scrollTo({ top, behavior: 'instant' });
          return { delta: layer.getBoundingClientRect().top + scrollY - before, scroll: scrollY };
        });
      });
      expect(observations.some((row) => row.scroll > 0)).toBe(true);
      for (const observation of observations) expect(Math.abs(observation.delta)).toBeLessThan(0.1);
    }
});
