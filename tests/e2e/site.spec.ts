import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { routes, type RouteId } from '@/config/routes';
import { pageSections, secondary } from '@/content/ar/pages';
import { homeSections } from '@/content/ar/home';
const pages = Object.keys(routes) as RouteId[];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
for (const id of pages) {
  test(`${id}: correct route, unique metadata, local section targets, nonce CSP and publication guards`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    const response = await page.goto(routes[id].ar);
    expect(response?.status()).toBe(200);
    expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
    expect(response?.headers()['content-security-policy']).not.toMatch(/unsafe-inline|unsafe-eval/);
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    const defs = id === 'home' ? homeSections : pageSections[id];
    expect(
      await page
        .locator('.section-rail a')
        .evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
    ).toEqual(defs.map((s) => `#${s.id}`));
    for (const section of defs) await expect(page.locator(`#${section.id}`)).toHaveCount(1);
    const global = page.locator('.desktop-global-navigation [aria-current="page"]');
    if (['home', 'about', 'services', 'contact'].includes(id))
      await expect(global).toHaveAttribute('href', routes[id].ar);
    else await expect(global).toHaveCount(0);
    if (id !== 'home') {
      await expect(page.locator('canvas')).toHaveCount(0);
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
      expect(
        JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)[
          '@type'
        ],
      ).toBe('WebPage');
      await page.waitForTimeout(900);
      expect(
        await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length),
      ).toBe(0);
    }
    const html = await response!.text();
    expect(html).not.toContain('At Pionexs, we place great importance');
    expect(html).not.toContain('hreflang=');
    expect(html).not.toContain('rel="canonical"');
    await expect(page.locator('.footer-credit')).toHaveText('تصميم وتطوير VelonWeb');
    await expect(page.locator('.footer-return')).toHaveAttribute(
      'href',
      id === 'home' ? '#introduction' : '#page-top',
    );
    expect(errors).toEqual([]);
  });
  test(`${id}: all nine widths and 200% text reflow without clipped layout`, async ({ page }) => {
    test.setTimeout(60000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(routes[id].ar);
    await page.evaluate(() => document.fonts.ready);
    for (const scale of [1, 2]) {
      await page.evaluate((scale) => {
        let style = document.getElementById('reflow-fixture') as HTMLStyleElement | null;
        if (!style) {
          style = document.createElement('style');
          style.id = 'reflow-fixture';
          style.nonce = document.querySelector('script')?.nonce ?? '';
          document.head.append(style);
        }
        style.textContent = `html{font-size:${16 * scale}px!important}`;
      }, scale);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          `${id} ${width}px ${scale * 100}%`,
        ).toBeLessThanOrEqual(width + 1);
      }
    }
  });
  if (id !== 'home')
    test(`${id}: desktop/mobile automated accessibility and readable complete source`, async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(routes[id].ar);
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 1000 });
        const scan = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
          .analyze();
        expect(scan.violations).toEqual([]);
      }
      if (id === 'terms' || id === 'privacy') {
        await expect(page.locator('.legal-introduction')).toHaveText(secondary.legal[id].intro);
        expect(await page.locator('.legal-section h2').allTextContents()).toEqual(
          secondary.legal[id].sections.map((s) => s.title),
        );
        expect(await page.locator('.legal-section p').allTextContents()).toEqual(
          secondary.legal[id].sections.flatMap((s) => s.paragraphs),
        );
      }
    });
}
test('internal client transitions reset page sections, retain document identity, manage focus and release the homepage scene', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      (window as Window & { policyErrors?: string[] }).policyErrors ??= [];
      (window as Window & { policyErrors?: string[] }).policyErrors!.push(event.violatedDirective);
    });
  });
  await page.goto('/');
  await page.evaluate(() => {
    (window as Window & { routeToken?: number }).routeToken = 27;
  });
  for (const id of ['about', 'services', 'contact', 'home'] as const) {
    await page.locator(`.desktop-global-navigation a[href="${routes[id].ar}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${routes[id].ar.replaceAll('/', '\\/')}$`));
    await expect(page.locator('#main-content')).toBeFocused();
    expect(await page.evaluate(() => (window as Window & { routeToken?: number }).routeToken)).toBe(
      27,
    );
    if (id !== 'home') await expect(page.locator('canvas')).toHaveCount(0);
  }
  await page.locator('.practice-entry').first().click();
  await expect(page).toHaveURL(/\/services\/#civil$/);
  await expect(page.locator('.section-rail [aria-current]')).toHaveAttribute('href', '#civil');
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/services\/#civil$/);
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(() => (window as Window & { policyErrors?: string[] }).policyErrors ?? []),
  ).toEqual([]);
});
test('all six pages expose content and actual navigation without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL: baseURL!,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  for (const id of pages) {
    const response = await page.goto(routes[id].ar);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await page.locator('.mobile-menu>summary').click();
    await expect(page.locator('.mobile-menu-panel a[href="/services/"]')).toBeVisible();
  }
  await expect(page.locator('.legal-section')).toHaveCount(8);
  await context.close();
});
test('encoded legal links, genuine 404s, English safeguards and legacy sitemap endpoints', async ({
  request,
}) => {
  for (const id of ['terms', 'privacy'] as const)
    for (const path of [routes[id].ar, encodeURI(routes[id].ar), routes[id].ar.normalize('NFD')])
      expect((await request.get(path)).status()).toBe(200);
  for (const path of [
    '/unknown/',
    '/unknown/nested/',
    '/en/',
    '/en/about/',
    '/en/services/',
    '/en/contact/',
    '/en/terms/',
    '/en/privacy/',
    '/src/content/en/secondary.draft.json',
  ])
    expect((await request.get(path)).status()).toBe(404);
  for (const path of ['/page-sitemap.xml', '/sitemap_index.xml', '/wp-sitemap.xml']) {
    const response = await request.get(path, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe('/sitemap.xml');
  }
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('<loc>');
});
test('mobile route changes and page indices work with real touch and keyboard', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL: baseURL!,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('/about/');
  await page.locator('.mobile-menu>summary').tap();
  await page.locator('.mobile-menu-panel a[href="/services/"]').tap();
  await expect(page).toHaveURL(/\/services\/$/);
  await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '');
  await page.locator('.mobile-section-disclosure>summary').tap();
  await page.locator('.mobile-section-disclosure a[href="#medical"]').tap();
  await expect(page.locator('#medical')).toBeFocused();
  await expect(page.locator('.mobile-current-number')).toHaveText('05 / 06');
  await page.locator('.mobile-section-disclosure>summary').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(page.locator('.mobile-section-disclosure>summary')).toBeFocused();
  await context.close();
});
test('zoom-equivalent 200% desktop layout and branded 404 recovery', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL: baseURL!,
    viewport: { width: 640, height: 450 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of pages) {
    await page.goto(routes[id].ar);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      641,
    );
  }
  const response = await page.goto('/missing-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'الصفحة غير موجودة' })).toBeVisible();
  await expect(page.locator('.section-rail')).toHaveCount(0);
  await expect(page.locator('.desktop-global-navigation [aria-current]')).toHaveCount(0);
  await context.close();
});

test('every page remains navigable at short laptop, landscape mobile and both tablet orientations', async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of pages)
    for (const [width, height] of [
      [1280, 720],
      [844, 390],
      [1024, 768],
      [768, 1024],
    ]) {
      await page.setViewportSize({ width: width!, height: height! });
      await page.goto(routes[id].ar);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        width! + 1,
      );
      if (width! < 1120) {
        await page.locator('.mobile-menu>summary').click();
        await page.locator('.mobile-menu-panel a').last().focus();
        await expect(page.locator('.mobile-menu-panel a').last()).toBeInViewport({ ratio: 0.8 });
        await page.keyboard.press('Escape');
        await expect(page.locator('.mobile-menu>summary')).toBeFocused();
        await page.locator('.mobile-section-disclosure>summary').click();
        const last = page.locator('.mobile-section-disclosure a').last();
        await last.focus();
        await expect(last).toBeInViewport({ ratio: 0.8 });
        await page.keyboard.press('Escape');
      } else {
        const last = page.locator('.section-rail a').last();
        await last.focus();
        await expect(last).toBeInViewport({ ratio: 0.8 });
      }
    }
});
