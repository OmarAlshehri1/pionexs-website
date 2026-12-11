import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('global navigation preserves verified live destinations without exposing English', async ({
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
      `https://pionexs.com/${slug}/`,
    );
  }
  await expect(page.getByRole('link', { name: 'English', exact: true })).toHaveCount(0);
  await expect(navigation.getByRole('link', { name: 'الرئيسية', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.locator('.hero-contact-link')).toHaveAttribute('href', 'tel:+966504161167');
});

test('section rail stays physically left, updates on scrolling and contains only real anchors', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const rail = page.getByRole('navigation', { name: 'أقسام الصفحة', exact: true });
  const first = rail.getByRole('link', { name: /الرئيسية/ });
  const last = rail.getByRole('link', { name: /تواصل معنا/ });
  await expect(first).toHaveAttribute('aria-current', 'location');
  expect(await rail.getByRole('link').count()).toBe(6);
  const railBox = (await rail.boundingBox())!;
  const titleBox = (await page.locator('.hero-title-group').boundingBox())!;
  const stageBox = (await page.locator('.brand-presentation').boundingBox())!;
  expect(railBox.x + railBox.width).toBeLessThan(titleBox.x);
  expect(stageBox.x).toBeGreaterThan(titleBox.x + titleBox.width);
  const anchors = await rail
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
  for (const anchor of anchors) await expect(page.locator(anchor)).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(last).toHaveAttribute('aria-current', 'location');
  await expect(rail).toHaveAttribute('data-tone', 'forest');
  const lane = await page.locator('.opening-contact').evaluate((footer) => {
    const style = getComputedStyle(footer, '::before');
    return { color: style.backgroundColor, width: Number.parseFloat(style.width) };
  });
  expect(lane.color).toBe('rgb(34, 77, 61)');
  expect(lane.width).toBeGreaterThan(railBox.x + railBox.width);
  const scrolled = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(scrolled.violations).toEqual([]);
  await first.click();
  await expect(page).toHaveURL(/#introduction$/);
  await expect(first).toHaveAttribute('aria-current', 'location');
  await last.click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(last).toHaveAttribute('aria-current', 'location');
});

test('direct hashes and mobile page index remain separate from global pages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#contact');
  const index = page.getByRole('navigation', { name: 'أقسام الصفحة للجوال' });
  // The mobile index scrolls with the opening, so scroll back to use it.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.locator('.mobile-section-disclosure > summary').click();
  await index.getByRole('link', { name: /تواصل معنا/ }).click();
  await expect(page).toHaveURL(/#contact$/);
  await page.locator('.mobile-section-disclosure > summary').click();
  await expect(index.getByRole('link', { name: /تواصل معنا/ })).toHaveAttribute(
    'aria-current',
    'location',
  );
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
  const panel = (await page.locator('.mobile-menu-panel').boundingBox())!;
  const hero = (await page.locator('.hero-opening').boundingBox())!;
  expect(panel.y + panel.height).toBeLessThanOrEqual(hero.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(result.violations).toEqual([]);
});

test('native mobile navigation and section links work without JavaScript', async ({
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
  await page.locator('.mobile-section-disclosure > summary').click();
  await page
    .getByRole('navigation', { name: 'أقسام الصفحة للجوال' })
    .getByRole('link', { name: /تواصل معنا/ })
    .click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator('#contact-title')).toBeVisible();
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
