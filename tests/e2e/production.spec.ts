import { expect, test } from '@playwright/test';
import { routes, type RouteId } from '../../src/config/routes';

for (const id of Object.keys(routes) as RouteId[]) {
  test(`${id}: linked structured graph, sharing metadata and release guards`, async ({ page }) => {
    const response = await page.goto(routes[id].ar);
    expect(response?.status()).toBe(200);
    const levels = await page
      .locator('h1,h2,h3,h4,h5,h6')
      .evaluateAll((headings) =>
        headings.filter((h) => h.checkVisibility()).map((h) => Number(h.tagName.slice(1))),
      );
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i++)
      expect(levels[i]! - levels[i - 1]!).toBeLessThanOrEqual(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'ar_SA');
    const script = page.locator('script[type="application/ld+json"]');
    const graph = JSON.parse((await script.textContent())!)['@graph'] as Record<string, unknown>[];
    const ids = graph.map((n) => n['@id']);
    expect(new Set(ids).size).toBe(ids.length);
    expect(graph.filter((n) => n['@type'] === 'Service')).toHaveLength(id === 'services' ? 6 : 0);
    expect(
      graph.some((n) => n['@type'] === 'Organization' && n.name === 'رواد القانون والصحة'),
    ).toBe(true);
    const policy = response!.headers()['content-security-policy']!;
    expect(await script.evaluate((e) => (e as HTMLScriptElement).nonce)).toBe(
      policy.match(/'nonce-([^']+)'/)?.[1],
    );
    expect(response!.headers()['x-robots-tag']).toBe('noindex, nofollow');
    await expect(page.locator('link[rel="canonical"],link[hreflang]')).toHaveCount(0);
    expect(await response!.text()).not.toMatch(/aggregateRating|openingHours|"legalName"/);
  });
}
test('static caches, source map privacy and constrained image optimization', async ({
  request,
}) => {
  const asset = await request.get('/brand/symbol.svg');
  expect(asset.status()).toBe(200);
  expect(asset.headers()['cache-control']).toContain('max-age=3600');
  expect(asset.headers()['content-type']).toContain('image/svg+xml');
  const html = await (await request.get('/')).text();
  const bundle = html.match(/src="([^"]+\.js)"/)?.[1];
  expect(bundle).toBeTruthy();
  const script = await request.get(bundle!);
  expect(script.headers()['cache-control']).toContain('immutable');
  expect((await request.get(`${bundle}.map`)).status()).toBe(404);
  expect(
    (await request.get('/_next/image?url=https%3A%2F%2Fexample.com%2Fx.png&w=640&q=75')).status(),
  ).toBe(400);
  expect(
    (
      await request.get('/_next/image?url=%2Fsrc%2Fcontent%2Fen%2Fsecondary.draft.json&w=640&q=75')
    ).status(),
  ).toBe(400);
});
test('document responses resist base injection and ignore redirect-like query values', async ({
  page,
  request,
}) => {
  const response = await request.get('/?next=https%3A%2F%2Fexample.com');
  expect(response.status()).toBe(200);
  expect(response.headers().location).toBeUndefined();
  expect(response.headers()['cross-origin-opener-policy']).toBe('same-origin');
  expect(response.headers()['x-dns-prefetch-control']).toBe('off');
  expect(response.headers()['content-security-policy']).toContain("base-uri 'none'");
  await page.route('**/', async (route) => {
    const original = await route.fetch();
    await route.fulfill({
      response: original,
      body: (await original.text()).replace('<head>', '<head><base href="/contact/">'),
    });
  });
  await page.goto('/');
  expect(new URL(await page.evaluate(() => document.baseURI)).pathname).toBe('/');
});
test('font delivery failure keeps Arabic content and native contact actions readable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.route('**/*.woff2', (route) => route.abort());
  await page.goto('/contact/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('main a[href="tel:+966504161167"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('navigation during graphics preparation releases the pending context', async ({ page }) => {
  let delayed = false;
  await page.route('**/brand/symbol.svg', async (route) => {
    if (route.request().resourceType() === 'fetch' && !delayed) {
      delayed = true;
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
    await route.continue();
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'loading', {
    timeout: 20000,
  });
  const previous = await page.locator('canvas').elementHandle();
  await page.locator('.desktop-global-navigation a[href="/about/"]').click();
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene-profile', 'about');
  await expect
    .poll(() =>
      previous!.evaluate((c) => (c as HTMLCanvasElement).getContext('webgl2')?.isContextLost()),
    )
    .toBe(true);
  await expect(page.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /ready|unavailable/,
    { timeout: 25000 },
  );
  await expect(page.locator('canvas')).toHaveCount(1);
});

test('forced colors preserves the masked identity and native menu affordance', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/', '/services/', '/1سياسة-الخصوصية/']) {
    await page.goto(path);
    const ink = await page.locator('.header-wordmark').evaluate((e) => ({
      mark: getComputedStyle(e).backgroundColor,
      canvas: getComputedStyle(e.closest('header')!).backgroundColor,
      adjust: getComputedStyle(e).forcedColorAdjust,
    }));
    const supportsForcedColors = await page.evaluate(
      () =>
        matchMedia('(forced-colors: active)').matches &&
        CSS.supports('forced-color-adjust', 'none'),
    );
    if (supportsForcedColors) {
      expect(ink.adjust).toBe('none');
    } else {
      const report = test.info();
      report.annotations.push({
        type: 'capability',
        description:
          'Forced colors/adjust unsupported by this engine; normal contrast and native keyboard fallback checked.',
      });
    }
    expect(ink.mark).not.toBe(ink.canvas);
    const menu = page.getByLabel('القائمة الرئيسية', { exact: true });
    await expect(menu).toBeVisible();
    expect(
      await page.locator('.menu-toggle-lines').evaluate((e) => getComputedStyle(e).backgroundColor),
    ).toBe(ink.mark);
    await menu.click();
    await expect(page.locator('.mobile-menu')).toHaveAttribute('open', '');
    await expect(page.locator('.mobile-menu-panel a').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
  }
});
