import { chromium } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
const phase = process.env.MEASURE_PHASE ?? 'phase07b';
if (!/^phase[0-9]{2}[bcd]?$/.test(phase)) throw Error('Invalid evidence phase');
const b = await chromium.launch({ channel: 'chrome' });
const results = [];
for (const [width, height] of [
  [1920, 1080],
  [1440, 1000],
  [1280, 720],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [375, 812],
  [320, 740],
]) {
  const p = await b.newPage({ viewport: { width, height } });
  await p.goto('http://127.0.0.1:3100');
  await p.waitForTimeout(1600);
  const result = await p.evaluate(async () => {
    const collisions = [];
    let samples = 0;
    for (let y = 0; y < document.documentElement.scrollHeight - innerHeight; y += 120) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const a = document.querySelector('.journey-layer').getBoundingClientRect();
      // Test the entire drawing region, not an inferred mesh silhouette.
      for (const el of document.querySelectorAll(
        '.chapter-copy h2,.chapter-copy h3,.chapter-copy p,.chapter-copy a,.chapter-copy summary,.chapter-copy label,.statistic dt,.company-values li,.statistic dd,.hero-title-group,.hero-details',
      )) {
        if (!el.checkVisibility()) continue;
        const c = el.getBoundingClientRect();
        if (
          c.bottom > 112 &&
          c.top < innerHeight &&
          a.right > c.left + 1 &&
          a.left < c.right - 1 &&
          a.bottom > c.top + 1 &&
          a.top < c.bottom - 1
        )
          collisions.push({
            y,
            element: el.tagName,
            text: el.textContent.slice(0, 25),
            a: { x: a.x, y: a.y, w: a.width, h: a.height },
            c: { x: c.x, y: c.y, w: c.width, h: c.height },
          });
      }
      samples++;
    }
    return { samples, collisions };
  });
  results.push({ width, height, ...result });
  await p.close();
}
await b.close();
await mkdir(`artifacts/${phase}`, { recursive: true });
await writeFile(`artifacts/${phase}/collisions.json`, JSON.stringify(results, null, 2));
console.log(
  results.map((r) => ({
    width: r.width,
    samples: r.samples,
    collisions: r.collisions.length,
    first: r.collisions[0],
  })),
);

if (results.some((result) => result.collisions.length > 0)) process.exitCode = 1;
