import { chromium, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
const dir = `artifacts/phase07b/${process.env.REVIEW_PASS}`;
await mkdir(dir, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  const p = await b.newPage({ viewport: { width, height } });
  await p.goto('http://127.0.0.1:3100');
  await expect(p.locator('.home-journey')).toHaveAttribute('data-journey', /desktop|mobile/);
  await p.waitForTimeout(1800);
  for (const id of ['about', 'approach', 'practice', 'process', 'contact']) {
    await p.evaluate((id) => {
      let el = document.querySelector(`#${id} .chapter-copy`);
      scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' });
    }, id);
    await p.waitForTimeout(500);
    await p.screenshot({ path: `${dir}/${width}-${id}.png` });
  }
  await p.close();
}
await b.close();
