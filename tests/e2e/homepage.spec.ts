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
  expect(await page.locator('.practice-disclosure h3').allTextContents()).toEqual(
    practiceAreas.value.map((area) => area.title),
  );
  expect(await page.locator('.practice-description p').allTextContents()).toEqual(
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

test('native practice explorer supports keyboard and one expanded practice at a time', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/#practice');
  const details = page.locator('.practice-disclosure');
  for (let i = 0; i < 6; i++) {
    const item = details.nth(i);
    if (!(await item.evaluate((el) => (el as HTMLDetailsElement).open))) {
      await item.locator('summary').focus();
      await page.keyboard.press('Enter');
    }
    await expect(item).toHaveJSProperty('open', true);
    await expect(item.locator('p')).toBeVisible();
    await expect(page.locator('.practice-disclosure[open]')).toHaveCount(1);
  }
});

test('all six practice disclosures retain verified destinations and stable link focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/#practice');
  for (let i = 0; i < 6; i++) {
    const item = page.locator('.practice-disclosure').nth(i);
    if (!(await item.evaluate((el) => (el as HTMLDetailsElement).open)))
      await item.locator('summary').click();
    const entry = item.locator('.practice-entry');
    await expect(entry).toHaveAttribute('href', `/services/#${practiceAreas.value[i]!.id}`);
    await entry.focus();
    await expect(entry).toBeFocused();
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
    await page.locator('.practice-disclosure').last().locator('summary').click();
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
