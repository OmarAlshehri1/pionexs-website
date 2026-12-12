import { chromium, expect } from '@playwright/test';
import { readFile, writeFile } from 'node:fs/promises';
const dir = 'artifacts/phase07c/final';
const manifest = JSON.parse(await readFile(`${dir}/manifest.json`, 'utf8'));
const browser = await chromium.launch({ channel: 'chrome' });
for (const [width, height, scale, javaScriptEnabled] of [
  [390, 844, 1, true],
  [320, 740, 2, true],
  [390, 844, 1, false],
]) {
  const context = await browser.newContext({ viewport: { width, height }, javaScriptEnabled });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3100');
  await page.evaluate(() => document.fonts.ready);
  if (javaScriptEnabled) await expect(page.locator('.scene-motion-control')).toBeVisible();
  if (scale === 2)
    await page.evaluate(() => {
      const style = document.createElement('style');
      style.nonce = document.querySelector('script').nonce;
      style.textContent = 'html{font-size:32px}';
      document.head.append(style);
    });
  const toggle = page.getByLabel('القائمة الرئيسية', { exact: true });
  await toggle.click();
  await page.waitForTimeout(700);
  const name = javaScriptEnabled ? `menu-open-${width}-${scale}x.png` : 'nojs-menu-open.png';
  await page.screenshot({ path: `${dir}/${name}` });
  manifest.files = manifest.files.filter((item) => item.name !== name);
  manifest.files.push({
    name,
    label: javaScriptEnabled
      ? `Separate menu/pause targets · ${width}px · ${scale * 100}% text`
      : 'Native no-JavaScript menu and close target',
  });
  await toggle.click();
  await expect(page.locator('.mobile-menu')).not.toHaveAttribute('open', '');
  await context.close();
}
await browser.close();
await writeFile(`${dir}/manifest.json`, JSON.stringify(manifest, null, 2));
