import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
  arabicIntroduction,
  practiceAreas,
  publishedStatistics,
  homepageClosingTitle,
} from '../../src/content/ar/home';
import { company } from '../../src/content/company';

const normalized = (text: string) => text.replace(/\s+/g, ' ').trim();

test('complete source-backed homepage is present without JavaScript, with all six practices and four steps', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL: baseURL!,
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  expect(normalized((await page.locator('.company-copy p').allTextContents()).join(' '))).toBe(
    normalized(arabicIntroduction.value.about),
  );
  expect(normalized((await page.locator('.approach-copy p').allTextContents()).join(' '))).toBe(
    normalized(arabicIntroduction.value.whyChoose),
  );
  expect(await page.locator('.company-values li').allTextContents()).toEqual([
    ...arabicIntroduction.value.values,
  ]);
  const statistics = await page.locator('.statistic dd').allTextContents();
  expect(statistics.map(normalized)).toEqual(publishedStatistics.value.map((stat) => stat.value));
  expect(await page.locator('.statistic dt').allTextContents()).toEqual(
    publishedStatistics.value.map((stat) => stat.label),
  );
  expect(await page.locator('.practice-panel h3').allTextContents()).toEqual(
    practiceAreas.value.map((area) => area.title),
  );
  expect(await page.locator('.practice-panel p').allTextContents()).toEqual(
    practiceAreas.value.map((area) => area.description),
  );
  expect(await page.locator('.process-stages h3').allTextContents()).toEqual(
    arabicIntroduction.value.process.map((step) => step.title),
  );
  expect(await page.locator('.process-stages p').allTextContents()).toEqual(
    arabicIntroduction.value.process.map((step) => step.description),
  );
  expect(normalized(await page.locator('.closing-copy h3').innerText())).toBe(homepageClosingTitle);
  await expect(page.locator('.closing-copy p')).toHaveText(arabicIntroduction.value.closing);
  await expect(page.locator('canvas')).toHaveAttribute('aria-hidden', 'true');
  await expect(
    page.locator('[data-sculpture-slot]').first().locator('.brand-symbol'),
  ).toBeVisible();
  await context.close();
});

test('deep links and history retain all six semantic destinations without section navigation', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#about');
  await expect(page.locator('#about')).toBeInViewport();
  await page.goto('/#contact');
  await expect(page.locator('#contact-title')).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/#about$/);
  for (const id of ['introduction', 'about', 'approach', 'practice', 'process', 'contact'])
    await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test('native practice index supports keyboard, one detail at a time and verified destinations', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#practice');
  const inputs = page.locator('.practice-option input');
  await inputs.first().focus();
  for (let i = 0; i < 6; i++) {
    if (i) await page.keyboard.press('ArrowDown');
    await expect(inputs.nth(i)).toBeChecked();
    await expect(page.locator('.practice-panel:visible')).toHaveCount(1);
    await expect(page.locator('.practice-panel:visible .practice-entry')).toHaveAttribute(
      'href',
      `/services/#${practiceAreas.value[i]!.id}`,
    );
  }
});

test('contact and complete footer preserve verified destinations and the owner-approved secure credit', async ({
  page,
}) => {
  await page.goto('/');
  for (const selector of [
    '.hero-contact-link',
    '.contact-number',
    '.footer-contact address > a:first-child',
  ])
    await expect(page.locator(selector)).toHaveAttribute('href', company.contacts.phone.href);
  for (const selector of ['.contact-email', '.footer-contact address a:nth-child(2)'])
    await expect(page.locator(selector)).toHaveAttribute('href', 'mailto:inf@pionexs.com');
  await expect(page.locator('.footer-contact address .text-link')).toHaveAttribute(
    'href',
    company.contacts.office.map,
  );
  await expect(page.locator('.footer-social a').nth(0)).toHaveAttribute(
    'href',
    company.contacts.social.x,
  );
  await expect(page.locator('.footer-social a').nth(1)).toHaveAttribute(
    'href',
    company.contacts.social.tiktok,
  );
  await expect(page.locator('.footer-credit')).toHaveText('تصميم وتطوير VelonWeb');
  const credit = page.locator('.footer-credit a');
  await expect(credit).toHaveAttribute('href', 'https://velonweb.com/');
  await expect(credit).toHaveAttribute('target', '_blank');
  await expect(credit).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(page.getByRole('navigation', { name: 'أهم الصفحات' }).getByRole('link')).toHaveCount(
    4,
  );
  await expect(
    page.getByRole('navigation', { name: 'مجالاتنا', exact: true }).getByRole('link'),
  ).toHaveCount(4);
  await expect(
    page.getByRole('navigation', { name: 'الروابط القانونية' }).getByRole('link'),
  ).toHaveCount(2);
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('a[href*="wa.me"], a[href*="whatsapp"]')).toHaveCount(0);
});

for (const width of [390, 1440])
  test(`full homepage and open section navigation accessibility at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.practice-option label').last().click();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
    if (width === 390) await page.keyboard.press('Escape');
    await page.locator('.site-footer').scrollIntoViewIfNeeded();
    const footer = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(footer.violations).toEqual([]);
  });

for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  test(`statistic suffixes share a rendered line and baseline at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/#approach');
    await page.evaluate(() => document.fonts.ready);
    for (const enlarged of [false, true]) {
      if (enlarged)
        await page.evaluate(() => {
          const sheet = document.createElement('style');
          sheet.nonce = document.querySelector('script[nonce]')?.getAttribute('nonce') ?? '';
          sheet.textContent = 'html { font-size: 200% !important; }';
          document.head.append(sheet);
        });
      const groups = await page.locator('.statistic-number').evaluateAll((elements) =>
        elements.map((el) => {
          const node = el.firstChild!;
          const rects = Array.from(node.textContent!).map((_, i) => {
            const range = document.createRange();
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const r = range.getBoundingClientRect();
            return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
          });
          return {
            text: node.textContent,
            rects,
            box: el.getBoundingClientRect().toJSON(),
            parent: el.parentElement!.getBoundingClientRect().toJSON(),
          };
        }),
      );
      expect(groups.map((g) => g.text)).toEqual(['800+', '200+', '8+']);
      for (const group of groups) {
        const digit = group.rects[0]!;
        const suffix = group.rects.at(-1)!;
        expect(Math.abs(digit.top - suffix.top)).toBeLessThan(1);
        expect(Math.abs(digit.bottom - suffix.bottom)).toBeLessThan(1);
        expect(suffix.left).toBeGreaterThan(digit.left);
        expect(group.box.right).toBeLessThanOrEqual(group.parent.right + 1);
        expect(group.box.left).toBeGreaterThanOrEqual(group.parent.left - 1);
        expect(Math.abs(group.box.right - group.parent.right)).toBeLessThan(1);
      }
    }
  });
}
