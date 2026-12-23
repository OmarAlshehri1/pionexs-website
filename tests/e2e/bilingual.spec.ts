import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes, type RouteId } from '@/config/routes';
import { labels } from '@/content/ui';
const ids = Object.keys(routes) as RouteId[];
for (const id of ids) {
  test(`English ${id}: server content, language, assets, semantics and protected metadata`, async ({
    page,
    request,
  }) => {
    const response = await request.get(routes[id].en);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain('lang="en"');
    expect(html).toContain('dir="ltr"');
    expect(response.headers()['x-robots-tag']).toContain('noindex');
    expect(response.headers()['content-security-policy']).toContain("base-uri 'none'");
    await page.goto(routes[id].en);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow',
    );
    await expect(page.locator('link[rel="canonical"],head link[hreflang]')).toHaveCount(0);
    const graph = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}',
    )['@graph'];
    expect(
      graph.some(
        (node: { inLanguage?: string; '@type': string }) =>
          node.inLanguage === 'en' &&
          ['WebPage', 'AboutPage', 'ContactPage'].includes(node['@type']),
      ),
    ).toBe(true);
    expect(
      await page
        .locator('img')
        .evaluateAll((nodes) =>
          nodes.every((n) => n instanceof HTMLImageElement && n.complete && n.naturalWidth > 0),
        ),
    ).toBe(true);
    if (id === 'home') {
      // Exercise immediate shrink from a positioned desktop scene before remeasurement.
      await expect(page.locator('.home-journey')).toHaveAttribute('data-journey', 'desktop');
      await expect(page.locator('.brand-presentation')).toHaveAttribute(
        'data-journey-transition',
        'settled',
      );
    }
    for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      if ((id === 'terms' || id === 'privacy') && width >= 1024)
        expect(
          (await page.locator('.legal-introduction').boundingBox())!.width,
        ).toBeGreaterThanOrEqual(640);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `English ${id} ${width}px`,
      ).toBe(true);
    }
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
  });
  test(`${id}: language switching preserves its equivalent page and document attributes`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(routes[id].ar);
    await page.evaluate(() => {
      document.documentElement.dataset.originalDocument = 'yes';
    });
    await page
      .locator('.header-language')
      .getByRole('link', { name: labels('ar').switchLanguage })
      .click();
    await expect(page).toHaveURL(new RegExp(routes[id].en + '$'));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await page.locator('html').getAttribute('data-original-document')).toBeNull();
    await page
      .locator('.header-language')
      .getByRole('link', { name: labels('en').switchLanguage })
      .click();
    expect(decodeURI(new URL(page.url()).pathname)).toBe(routes[id].ar);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  });
}
test('English no-JavaScript documents and mobile language links remain native', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: baseURL!,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const id of ids) {
    await page.goto(routes[id].en);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('.brand-presentation[data-scene="ready"]')).toHaveCount(0);
    await expect(page.locator('main .brand-symbol').first()).toBeVisible();
  }
  await page.goto('/en/services/');
  await page.locator('.mobile-menu summary').click();
  await page.locator('.mobile-menu-panel .language-switch a').click();
  expect(decodeURI(new URL(page.url()).pathname)).toBe('/services/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await context.close();
});
test('the URL overrides a spoofed locale header and unknown English routes remain real 404s', async ({
  request,
}) => {
  const image = await request.get('/media/hero-mobile.webp');
  expect(image.headers()['cache-control']).toBe(
    'public, max-age=3600, stale-while-revalidate=86400',
  );
  const ar = await request.get('/about/', { headers: { 'x-site-locale': 'en' } });
  expect(await ar.text()).toContain('lang="ar"');
  for (const [path, locale, heading] of [
    ['/unknown/', 'ar', 'الصفحة غير موجودة'],
    ['/en/unknown/', 'en', 'Page not found'],
  ] as const) {
    const response = await request.get(path);
    const html = await response.text();
    expect(response.status()).toBe(404);
    expect(html).toContain(`lang="${locale}"`);
    expect(html).toMatch(new RegExp(`<h1[^>]*>${heading}</h1>`));
  }

  for (const path of [
    '/en/unknown/',
    '/en/about/nested/',
    '/en/%65n/',
    '/src/content/en/secondary.draft.json',
  ])
    expect((await request.get(path)).status()).toBe(404);
});
test('the approved hero asset loads in both languages without duplicate scenes or inline styles', async ({
  page,
}) => {
  for (const path of ['/', '/en/'] as const) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.hero-photograph img')).toBeVisible();
    await expect(page.getByRole('img', { name: 'رمز رواد القانون والصحة' })).toHaveCount(0);
    await expect(page.locator('.header-brand')).toHaveAccessibleName(
      path === '/' ? 'رواد القانون والصحة — الرئيسية' : 'PIONEERS law & healthcare — Home',
    );
    expect(
      await page
        .locator('.hero-values span')
        .evaluateAll((nodes) => nodes.every((node) => getComputedStyle(node).opacity === '1')),
    ).toBe(true);
    expect(
      await page
        .locator('.hero-photograph img')
        .evaluate((e) => (e as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(page.locator('main [style]')).toHaveCount(0);
    expect(await page.locator('body').evaluate((e) => getComputedStyle(e).fontFamily)).not.toMatch(
      /Tajawal|Manrope/,
    );
  }
});

test('short native menus keep every page and language action visibly inside the viewport', async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.mobile-menu summary').click();
    await expect(page.locator('.mobile-menu')).toHaveAttribute('open', '');
    await page.waitForTimeout(450);
    const panel = await page.locator('.mobile-menu-panel').boundingBox();
    expect(panel!.height).toBeGreaterThanOrEqual(220);
    for (const action of await page.locator('.mobile-menu-panel a').all())
      await expect(action).toBeInViewport({ ratio: 0.95 });
    expect(
      await page
        .locator('.global-header')
        .evaluate((e) => e.getBoundingClientRect().height <= innerHeight),
    ).toBe(true);
  }
});
