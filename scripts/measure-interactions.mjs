import { chromium, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch({ channel: 'chrome' });
const rows = [];
for (const width of [1440, 390])
  for (const [id, path] of [
    ['home', '/'],
    ['about', '/about/'],
    ['services', '/services/'],
    ['contact', '/contact/'],
    ['terms', '/1الشروط-والأحكام/'],
    ['privacy', '/1سياسة-الخصوصية/'],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : 1000 },
      hasTouch: width === 390,
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.engineeringInteractions = [];
      if (PerformanceObserver.supportedEntryTypes.includes('event'))
        new PerformanceObserver((list) => {
          for (const e of list.getEntries())
            if (e.interactionId)
              window.engineeringInteractions.push({
                name: e.name,
                duration: e.duration,
                inputDelay: e.processingStart - e.startTime,
                processing: e.processingEnd - e.processingStart,
                interactionId: e.interactionId,
              });
        }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    });
    await page.goto(`http://127.0.0.1:3100${path}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('.brand-presentation')).toHaveAttribute(
      'data-scene',
      /ready|unavailable/,
      { timeout: 25000 },
    );
    const actions = [];
    if (width === 390) {
      await page.getByLabel('القائمة الرئيسية', { exact: true }).tap();
      await page.keyboard.press('Escape');
      actions.push('mobile menu open/close');
    }
    if (id === 'home' || id === 'services') {
      await page.locator('.practice-option label').nth(4).click();
      actions.push('native practice selection');
    }
    await page.locator('.footer-preferences > summary').click();
    actions.push('footer preferences');
    await page.locator('.scene-motion-control').click();
    actions.push('motion pause');
    await page.waitForTimeout(1000);
    const events = await page.evaluate(() => window.engineeringInteractions);
    rows.push({
      id,
      width,
      actions,
      events,
      peakObservedEventDuration: events.length ? Math.max(...events.map((e) => e.duration)) : null,
    });
    await context.close();
  }
await browser.close();
await writeFile(
  'artifacts/phase08/synthetic-interactions.json',
  JSON.stringify(
    {
      method:
        'Unthrottled local Chrome, discrete real browser inputs; event threshold 16ms and browser quantization. This is synthetic observed event timing, NOT field INP or a full interaction distribution.',
      browser: browser.version(),
      rows,
    },
    null,
    2,
  ),
);
console.log(rows.map(({ events, ...r }) => ({ ...r, observedEvents: events.length })));
