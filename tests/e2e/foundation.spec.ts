import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

for (const width of widths) {
  test(`responsive foundation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    expect(
      await page
        .locator('img')
        .evaluateAll((images) =>
          images.every(
            (image) =>
              image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0,
          ),
        ),
    ).toBe(true);
    expect(await page.evaluate(() => document.fonts.status)).toBe('loaded');
  });
}

test('semantic Arabic-first preview has no runtime or console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('canvas')).toHaveCount(1);
  await expect(page.locator('canvas')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('.journey-layer .brand-symbol')).toHaveAttribute(
    'alt',
    'رمز رواد القانون والصحة',
  );
  await expect(page.getByRole('navigation', { name: 'التنقل الرئيسي', exact: true })).toBeVisible();
  await expect(page.locator('.section-rail,.mobile-section-index')).toHaveCount(0);
  await expect(page.getByRole('contentinfo')).toBeVisible();
  expect(errors).toEqual([]);
});

test('skip navigation is visible on focus and reaches the main content', async ({
  page,
  browserName,
}) => {
  await page.goto('/');
  // macOS WebKit traverses links with Option+Tab when full keyboard access is off.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  const skip = page.getByRole('link', { name: 'انتقل إلى المحتوى' });
  await expect(skip).toBeFocused();
  expect((await skip.boundingBox())?.y).toBeGreaterThanOrEqual(0);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

for (const width of [390, 1440]) {
  test(`axe WCAG 2.2 AA scan at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test('short landscape and 200% text remain within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/');
  await page.evaluate(() => {
    const style = document.createElement('style');
    style.nonce = document.querySelector('script')!.nonce;
    style.textContent = 'html { font-size: 200%; }';
    document.head.append(style);
  });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe(
    '32px',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `200% text at ${width}px`,
    ).toBe(true);
  }
});

test('essential identity remains server-rendered with JavaScript disabled', async ({
  browser,
  baseURL,
}) => {
  if (!baseURL) throw new Error('Browser baseURL is required.');
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    page.locator('[data-sculpture-slot]').first().locator('.brand-symbol'),
  ).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'بتكاتف هامات قانونية وطبية متخصصة نفتخر بتقديم الخدمات القانونية لكم.',
  );
  await context.close();
});

test('reduced motion removes nonessential movement tokens', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const duration = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--duration-scene').trim(),
  );
  expect(Number.parseFloat(duration)).toBe(0);
});

test('production CSP uses a fresh nonce, blocks injected scripts and permits hydration', async ({
  page,
  request,
}) => {
  const first = await request.get('/');
  const second = await request.get('/');
  const headers = first.headers();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['permissions-policy']).toContain('camera=()');
  expect(headers['strict-transport-security']).toBeUndefined();
  const policy = headers['content-security-policy']!;
  expect(policy).not.toMatch(/unsafe-inline|unsafe-eval/);
  expect(policy).not.toBe(second.headers()['content-security-policy']);
  const nonce = policy.match(/'nonce-([^']+)'/)?.[1];
  expect(nonce).toHaveLength(32);
  await page.goto('/');
  const nonces = await page
    .locator('script')
    .evaluateAll((scripts) => scripts.map((script) => script.nonce));
  expect(nonces.length).toBeGreaterThan(0);
  expect(nonces.every(Boolean)).toBe(true);
  // Inject into parser input, rather than DevTools evaluation (which is a trusted automation context).
  await page.route('**/', async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(
      '<head>',
      '<head><script>document.documentElement.dataset.injected = "executed"</script>',
    );
    await route.fulfill({ response, body });
  });
  await page.goto('/');
  expect(await page.locator('html').getAttribute('data-injected')).toBeNull();
});

test('preview cannot index or advertise unimplemented/localized routes', async ({ request }) => {
  const page = await request.get('/');
  const html = await page.text();
  expect(page.headers()['x-robots-tag']).toBe('noindex, nofollow');
  expect(html).toMatch(/name="robots" content="noindex, nofollow"/);
  expect(html).not.toContain('hreflang=');
  expect(html).not.toContain('rel="canonical"');
  expect(html).not.toContain('Bringing together specialist');
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
  for (const path of ['/en/unknown/', '/definitely-missing/', '/dev/typography/']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
