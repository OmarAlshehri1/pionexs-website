import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('global navigation preserves Arabic destinations and exposes the approved English review switch', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي', exact: true });
  await expect(navigation.getByRole('link', { name: 'الرئيسية', exact: true })).toHaveAttribute(
    'href',
    '/',
  );
  for (const [label, slug] of [
    ['نبذة عنا', 'about'],
    ['خدماتنا', 'services'],
    ['تواصل معنا', 'contact'],
  ] as const) {
    await expect(navigation.getByRole('link', { name: label, exact: true })).toHaveAttribute(
      'href',
      `/${slug}/`,
    );
  }
  await expect(page.locator('.header-language a')).toHaveAttribute('href', '/en/');
  await expect(page.locator('.header-language [aria-current]')).toHaveText('AR');
  await expect(navigation.getByRole('link', { name: 'الرئيسية', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.locator('.hero-contact-link')).toHaveAttribute('href', 'tel:+966504161167');
});

test('rail and mobile index are removed and the hero reclaims the full content width', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.section-rail,.mobile-section-index')).toHaveCount(0);
  const hero = (await page.locator('.hero-opening').boundingBox())!;
  expect(hero.x).toBeLessThan(80);
  expect(hero.width).toBeGreaterThan(1250);
  await expect(page.locator('[data-sculpture-slot]')).toHaveCount(6);
});

test('mobile direct fragments remain functional without a replacement sidebar', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#contact');
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact-title')).toBeInViewport();
  await expect(page.locator('.mobile-section-index')).toHaveCount(0);
});

test('mobile menu supports keyboard, Escape, outside close and clean resize', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.locator('.mobile-menu');
  const toggle = page.getByLabel('القائمة الرئيسية', { exact: true });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveJSProperty('open', true);
  const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي للجوال' });
  await expect(navigation).toBeVisible();
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(navigation.getByRole('link', { name: /الرئيسية/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveJSProperty('open', false);
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.getByRole('heading', { level: 1 }).click();
  await expect(menu).toHaveJSProperty('open', false);
  await toggle.click();
  await navigation.getByRole('link', { name: /الرئيسية/ }).focus();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(menu).toHaveJSProperty('open', false);
  await expect(page.locator('.header-brand')).toBeFocused();
});

test('open mobile menu is accessible and does not cover the hero or trap document scrolling', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByLabel('القائمة الرئيسية', { exact: true }).click();
  await page.evaluate(() => document.fonts.ready);
  // Native focus/scroll anchoring can move the document during font loading.
  // This opening-state assertion explicitly starts at the document top.
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  // Compare settled entrance edges in one layout snapshot.
  await expect
    .poll(() =>
      page.evaluate(() => {
        const panel = document.querySelector('.mobile-menu-panel')!.getBoundingClientRect();
        const hero = document.querySelector('.hero-opening')!.getBoundingClientRect();
        return hero.top - panel.bottom;
      }),
    )
    .toBeGreaterThanOrEqual(0);
  // Opening the native menu changes header height and must remeasure the scene anchors.
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const a = document.querySelector('.journey-layer')!.getBoundingClientRect();
        const t = document.querySelector('.hero-title-group')!.getBoundingClientRect();
        return a.right > t.left && a.left < t.right && a.bottom > t.top && a.top < t.bottom;
      }),
    )
    .toBe(false);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(result.violations).toEqual([]);
});

test('native mobile navigation and footer links work without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: baseURL!,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('/');
  const toggle = page.getByLabel('القائمة الرئيسية', { exact: true });
  await toggle.click();
  await expect(page.getByRole('navigation', { name: 'التنقل الرئيسي للجوال' })).toBeVisible();
  await toggle.click();
  await page
    .locator('.footer-columns nav')
    .first()
    .getByRole('link', { name: 'الرئيسية', exact: true })
    .click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('.hero-title')).toBeVisible();
  await context.close();
});

test('short laptop and mobile landscape keep the opening and menu usable', async ({ page }) => {
  for (const size of [
    { width: 1280, height: 600 },
    { width: 844, height: 390 },
    { width: 1024, height: 768 },
  ]) {
    await page.setViewportSize(size);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (size.width < 1120) {
      await page.getByLabel('القائمة الرئيسية', { exact: true }).click();
      expect(
        await page
          .locator('.global-header')
          .evaluate((element) => element.getBoundingClientRect().height <= innerHeight + 1),
      ).toBe(true);
      const last = page
        .getByRole('navigation', { name: 'التنقل الرئيسي للجوال' })
        .getByRole('link', { name: /تواصل معنا/ });
      await last.scrollIntoViewIfNeeded();
      await expect(last).toBeVisible();
    }
  }
});

test('reduced motion disables entrance animation and smooth anchor travel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(
    await page
      .locator('.hero-line')
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe('none');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe(
    'auto',
  );
  await expect(page.locator('.hero-title')).toBeVisible();
});
