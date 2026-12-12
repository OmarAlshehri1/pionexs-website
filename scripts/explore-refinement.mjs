import { chromium, expect } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
const dir = 'artifacts/phase07c/exploration';
await mkdir(dir, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const observations = [];
const palettes = {
  porcelain:
    '.home-journey .company-introduction{background:#fff9f7}.home-journey .practice-areas{background:#f0eae1}.home-journey .work-process{background:#e3c7a7}',
  limestone:
    '.home-journey .company-introduction{background:#f0eae1}.home-journey .practice-areas{background:#fff9f7}.home-journey .work-process{background:#f0eae1}',
};
const processes = {
  'a-timeline':
    '.home-journey .process-stages{display:block;position:relative}.home-journey .process-stages::before{content:"";position:absolute;right:1.5rem;top:1rem;bottom:3rem;width:1px;background:#224d3d44}.home-journey .process-stages li{position:relative;display:grid;grid-template-columns:3rem minmax(0,1fr);gap:1.5rem;margin:0 0 1.5rem}.home-journey .process-number{font-size:2rem;background:#e3c7a7;position:relative;padding-block:.25rem}',
  'b-progression':
    '.process-experiment{margin-top:2rem}.process-experiment details{padding:1rem 0}.process-experiment summary{display:flex;align-items:center;gap:1rem;font-size:1.4rem;cursor:pointer;list-style:none}.process-experiment summary span{font:1.5rem var(--font-english);color:#224d3d}.process-experiment details[open]{background:#fff9f755;padding:1.5rem}.process-experiment p{font-size:1.125rem;line-height:1.9;margin-top:1rem}',
  'c-editorial': '',
};
async function style(page, css) {
  await page.evaluate((css) => {
    const s = document.createElement('style');
    s.nonce = document.querySelector('script').nonce;
    s.textContent = css;
    document.head.append(s);
  }, css);
}
for (const [width, height] of [
  [1440, 1000],
  [390, 844],
]) {
  for (const [name, css] of Object.entries(palettes)) {
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto('http://127.0.0.1:3000');
    await expect(p.locator('.home-journey')).toHaveAttribute('data-journey', /desktop|mobile/);
    await style(p, css);
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `${dir}/palette-${name}-${width}-full.png`, fullPage: true });
    for (const id of ['introduction', 'about', 'approach', 'practice', 'process', 'contact']) {
      await p
        .locator(id === 'introduction' ? '.hero-title-group' : `#${id} .chapter-copy`)
        .evaluate((el) =>
          scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
        );
      await p.waitForTimeout(550);
      await p.screenshot({ path: `${dir}/palette-${name}-${width}-${id}.png` });
    }
    observations.push({
      palette: name,
      width,
      pageHeight: await p.evaluate(() => document.documentElement.scrollHeight),
    });
    await p.close();
  }
  for (const [name, css] of Object.entries(processes)) {
    const p = await b.newPage({ viewport: { width, height } });
    await p.goto('http://127.0.0.1:3000');
    await expect(p.locator('.home-journey')).toHaveAttribute('data-journey', /desktop|mobile/);
    await p.evaluate(() => document.fonts.ready);
    await style(p, css);
    await expect(p.locator('.brand-presentation')).toHaveAttribute(
      'data-scene',
      /ready|unavailable/,
      { timeout: 25000 },
    );
    await p.waitForTimeout(700);
    if (name === 'b-progression')
      await p.evaluate(() => {
        const ol = document.querySelector('.process-stages');
        const wrap = document.createElement('div');
        wrap.className = 'process-experiment';
        for (const [i, li] of Array.from(ol.children).entries()) {
          const d = document.createElement('details');
          d.name = 'process-experiment';
          d.open = i === 0;
          const s = document.createElement('summary');
          const n = document.createElement('span');
          n.textContent = String(i + 1).padStart(2, '0');
          s.append(n, li.querySelector('h3').textContent);
          d.append(s, li.querySelector('p').cloneNode(true));
          wrap.append(d);
        }
        ol.replaceWith(wrap);
      });
    await p
      .locator('#process .chapter-copy')
      .evaluate((el) =>
        scrollTo({ top: el.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' }),
      );
    await p.waitForTimeout(1000);
    await p.screenshot({ path: `${dir}/process-${name}-${width}.png` });
    if (name === 'b-progression') {
      await p.locator('.process-experiment details').nth(2).locator('summary').click();
      await p.screenshot({ path: `${dir}/process-${name}-${width}-selected.png` });
    }
    await p.close();
  }
}
// Same single homepage scene, using the existing development-only comparison route.
for (const [light, idle] of [
  ['studio', 'suspended'],
  ['silk', 'suspended'],
  ['studio', 'drift'],
]) {
  const c = await b.newContext({
    viewport: { width: 1440, height: 1000 },
    recordVideo: { dir, size: { width: 1440, height: 1000 } },
  });
  const p = await c.newPage();
  await p.goto(`http://127.0.0.1:3000/dev/motion/?light=${light}&idle=${idle}`);
  await expect(p.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
    timeout: 30000,
  });
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${dir}/light-${light}-motion-${idle}.png` });
  await p.waitForTimeout(9000);
  await p.screenshot({ path: `${dir}/light-${light}-motion-${idle}-later.png` });
  const v = p.video();
  await c.close();
  await v.saveAs(`${dir}/light-${light}-motion-${idle}.webm`);
}
await b.close();
await writeFile(`${dir}/observations.json`, JSON.stringify(observations, null, 2));
