import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {
  arabicIntroduction,
  homeSections,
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
  expect(await page.locator('.practice-entry h3').allTextContents()).toEqual(
    practiceAreas.value.map((area) => area.title),
  );
  expect(await page.locator('.practice-entry p').allTextContents()).toEqual(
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
  await expect(page.locator('.brand-symbol')).toBeVisible();
  await context.close();
});

test('six real section anchors track explicit navigation, rapid scroll, history and the footer', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const rail = page.getByRole('navigation', { name: 'أقسام الصفحة', exact: true });
  await expect(rail.getByRole('link')).toHaveCount(homeSections.length);
  const header = (await page.locator('.global-header').boundingBox())!;
  for (const section of homeSections) {
    await rail.locator(`a[href="#${section.id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${section.id}$`));
    await expect(rail.locator('a[aria-current="location"]')).toHaveAttribute(
      'href',
      `#${section.id}`,
    );
    const heading = (await page
      .locator(`#${section.id} ${section.id === 'introduction' ? 'h1' : 'h2'}`)
      .boundingBox())!;
    expect(heading.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
    expect(heading.x).toBeGreaterThan(
      (await rail.boundingBox())!.x + (await rail.boundingBox())!.width,
    );
  }
  await page.evaluate(() =>
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
  );
  await expect(rail.locator('a[aria-current="location"]')).toHaveAttribute('href', '#contact');
  await page.evaluate(() => {
    for (const id of ['about', 'process', 'introduction', 'contact', 'practice']) {
      const el = document.getElementById(id)!;
      window.scrollTo({ top: el.offsetTop - 128, behavior: 'instant' });
    }
  });
  await expect(rail.locator('a[aria-current="location"]')).toHaveAttribute('href', '#practice');
  await rail.locator('a[href="#about"]').click();
  await rail.locator('a[href="#contact"]').click();
  await page.goBack();
  await expect(page).toHaveURL(/#about$/);
  await expect(rail.locator('a[aria-current="location"]')).toHaveAttribute('href', '#about');
});

test('mobile section disclosure supports keyboard, Escape and explicit target focus without crowding the header', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const summary = page.locator('.mobile-section-disclosure > summary');
  const details = page.locator('.mobile-section-disclosure');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(details).toHaveJSProperty('open', true);
  await page.keyboard.press('Escape');
  await expect(details).toHaveJSProperty('open', false);
  await expect(summary).toBeFocused();
  await summary.click();
  await page
    .getByRole('navigation', { name: 'أقسام الصفحة للجوال' })
    .getByRole('link', { name: /مجالاتنا القانونية/ })
    .click();
  await expect(details).toHaveJSProperty('open', false);
  await expect(page.locator('#practice')).toBeFocused();
  await expect(summary).toContainText('04 / 06');
  await expect(page.locator('.global-header')).toBeVisible();
  expect(
    await page.locator('.global-header').evaluate((el) => el.getBoundingClientRect().height),
  ).toBeLessThanOrEqual(89);
});

test('practice links retain verified destinations and hover/focus do not reflow rows', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');
  const entries = page.locator('.practice-entry');
  await expect(entries).toHaveCount(6);
  for (let index = 0; index < 6; index++) {
    const entry = entries.nth(index);
    await expect(entry).toHaveAttribute('href', `/services/#${practiceAreas.value[index]!.id}`);
    await entry.scrollIntoViewIfNeeded();
    // WebKit may round viewport auto-scroll while positioning the pointer.
    // Document coordinates still detect actual row movement/reflow.
    const documentBox = () =>
      entry.evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return { x: x + scrollX, y: y + scrollY, width, height };
      });
    const before = await documentBox();
    await entry.hover();
    await page.waitForTimeout(190);
    expect(await documentBox()).toEqual(before);
    await expect(entry).toHaveCSS('color', 'rgb(34, 77, 61)');
    expect(await entry.evaluate((el) => getComputedStyle(el, '::before').backgroundColor)).toBe(
      'rgb(227, 199, 167)',
    );
    await expect
      .poll(() => entry.evaluate((el) => getComputedStyle(el, '::before').transform))
      .toBe('matrix(1, 0, 0, 1, 0, 0)');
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
    if (width === 390) await page.locator('.mobile-section-disclosure > summary').click();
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
