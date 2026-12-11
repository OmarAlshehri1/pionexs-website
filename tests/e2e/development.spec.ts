import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('development headers use the narrow report-only CSP and remain noindex', async ({
  request,
}) => {
  const response = await request.get('/');
  const headers = response.headers();
  expect(headers['content-security-policy-report-only']).toContain("object-src 'none'");
  expect(headers['content-security-policy-report-only']).not.toMatch(/unsafe-inline|unsafe-eval/);
  expect(headers['content-security-policy']).toBeUndefined();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['permissions-policy']).toContain('microphone=()');
  expect(headers['x-robots-tag']).toBe('noindex, nofollow');
});

test('local-only typography specimen renders loaded Arabic/English fonts', async ({ page }) => {
  const response = await page.goto('/dev/typography/');
  expect(response?.status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('رواد القانون والصحة');
  await expect(page.getByRole('heading', { name: 'PIONEERS law & healthcare' })).toBeVisible();
  await expect(page.locator('[lang="en"]')).toHaveAttribute('dir', 'ltr');
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
