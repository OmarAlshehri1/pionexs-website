import { test, expect } from '@playwright/test';

test('motion preserves CSP, initializes without style attributes and follows reversible scroll progress', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.addInitScript(() => {
    (window as Window & { policyErrors?: string[] }).policyErrors = [];
    document.addEventListener('securitypolicyviolation', (e) =>
      (window as Window & { policyErrors?: string[] }).policyErrors!.push(e.violatedDirective),
    );
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.home-opening')).toHaveAttribute('data-motion', 'active');
  const stage = page.locator('.brand-presentation');
  await expect(page.locator('.home-journey')).toHaveAttribute('data-journey', 'desktop');
  await expect(stage).toHaveAttribute('data-chapter', 'introduction');
  await page.locator('#contact .chapter-copy').scrollIntoViewIfNeeded();
  await expect(stage).toHaveAttribute('data-chapter', 'contact');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(stage).toHaveAttribute('data-chapter', 'introduction');
  await expect(page.locator('main [style]')).toHaveCount(0);
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(() => (window as Window & { policyErrors?: string[] }).policyErrors),
  ).toEqual([]);
});

test('live reduced-motion changes release all choreography and restore a stable static page', async ({
  page,
}) => {
  await page.goto('/#process');
  await expect(page.locator('.home-opening')).toHaveAttribute('data-motion', 'active');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.home-opening')).toHaveAttribute('data-motion', 'reduced');
  await expect
    .poll(() =>
      page.locator('.brand-presentation').evaluate((el) => getComputedStyle(el).transform),
    )
    .toBe('none');
  await expect
    .poll(() =>
      page
        .locator('.home-opening')
        .evaluate(
          (el) =>
            el.getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length,
        ),
    )
    .toBe(0);
  await expect(page.locator('.process-stages li')).toHaveCount(4);
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'static');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.locator('.home-opening')).toHaveAttribute('data-motion', 'active');
  // One paused scrub per rule/stage, no duplicate timelines after preference changes.
  expect(
    await page
      .locator('.process-number')
      .first()
      .evaluate((el) => el.getAnimations().length),
  ).toBe(1);
});

test('unsupported or failing native animation retains all essential text and working fragment targets', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Element.prototype.animate = () => {
      throw new Error('Simulated unavailable animation engine');
    };
  });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/#practice');
  await expect(page.locator('.practice-entry')).toHaveCount(6);
  await expect(page.locator('.practice-entry').first()).toBeVisible();
  await expect(page.locator('#practice-title')).toBeVisible();
  await expect(page.locator('[data-sculpture-slot=practice]')).toHaveCount(1);
  await expect(page.locator('#about .company-copy')).toContainText('رواد');
  expect(errors).toEqual([]);
});

test('process stage chambers progress sequentially and reveal effects do not replay on reverse scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#process');
  await expect(page.locator('#process')).toHaveAttribute('data-entered', 'true');
  await page.waitForTimeout(1200);
  const stages = page.locator('.process-stages li');
  for (let i = 0; i < 4; i++) {
    await stages.nth(i).evaluate((el) =>
      scrollTo({
        top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.4,
        behavior: 'instant',
      }),
    );
    await expect(stages.nth(i)).toHaveAttribute('data-stage-active', 'true');
    await expect(page.locator('.process-stages [data-stage-active]')).toHaveCount(1);
  }
  await page.locator('#about').scrollIntoViewIfNeeded();
  await expect(page.locator('#about')).toHaveAttribute('data-entered', 'true');
  await page.waitForTimeout(1300);
  await page.locator('#process').scrollIntoViewIfNeeded();
  await page.locator('#about').scrollIntoViewIfNeeded();
  expect(
    await page
      .locator('#about [data-motion-item]')
      .evaluateAll((els) => els.flatMap((el) => el.getAnimations()).length),
  ).toBe(0);
});

test('mobile uses shorter effects, secure credit and native touch without moving row geometry', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL: baseURL!,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto('/#practice');
  const row = page.locator('.practice-entry').first();
  await row.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  await expect(row).toHaveAttribute('href', '/services/#civil');
  expect(
    await page
      .locator('.home-opening')
      .evaluate((el) => getComputedStyle(el).getPropertyValue('--duration-editorial').trim()),
  ).toMatch(/^(430ms|\.43s|0\.43s)$/);
  type Rect = { x: number; y: number; width: number; height: number };
  let touchBox: Rect | undefined;
  await page.exposeFunction('observeNativeTouch', (rect: Rect) => {
    touchBox = rect;
  });
  await row.evaluate((el) =>
    el.addEventListener(
      'touchstart',
      () => {
        const { x, y, width, height } = el.getBoundingClientRect();
        void (
          window as Window & { observeNativeTouch?: (rect: unknown) => Promise<void> }
        ).observeNativeTouch?.({ x, y, width, height });
      },
      { once: true },
    ),
  );
  await row.tap();
  await expect(page).toHaveURL(/\/services\/#civil$/);
  await expect(page.locator('#civil-title')).toBeVisible();
  for (const axis of ['x', 'y', 'width', 'height'] as const)
    expect(touchBox?.[axis]).toBeCloseTo(box![axis], 3);
  await page.goto('/#contact');
  await expect(page.locator('#contact-title')).toBeInViewport();
  await expect(page.locator('.footer-credit a')).toHaveAttribute('rel', 'noopener noreferrer');
  await context.close();
});

test('motion review tools are unavailable in the production build', async ({ page }) => {
  const response = await page.goto('/dev/motion/?concept=recede');
  expect(response?.status()).toBe(404);
});
