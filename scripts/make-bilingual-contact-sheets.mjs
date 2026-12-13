// Inspection sheets contain actual rendered screenshots, with no retouching of page captures.
import { chromium } from '@playwright/test';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { reviewRoot, languages, reviewPages } from './final-review-config.mjs';
const directory = `${reviewRoot}/inspection`;
await mkdir(directory, { recursive: true });
const manifest = JSON.parse(
  await readFile(`${reviewRoot}/final/manifest.json`, 'utf8'),
).screenshots;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1680, height: 1000 } });
const groups = [];
for (const locale of languages)
  for (const entry of reviewPages)
    groups.push({
      name: `${locale}-${entry.id}-widths`,
      rows: manifest.filter(
        (m) => m.locale === locale && m.page === entry.id && m.kind === 'opening',
      ),
    });
for (const locale of languages)
  for (const width of [390, 1440])
    groups.push({
      name: `${locale}-sections-${width}`,
      rows: manifest.filter(
        (m) => m.locale === locale && m.viewport.width === width && m.kind === 'section',
      ),
    });
groups.push({
  name: 'menus-and-fallbacks',
  rows: manifest.filter((m) => ['menu', 'fallback'].includes(m.kind)),
});
const sheets = groups.flatMap((group) =>
  Array.from({ length: Math.ceil(group.rows.length / 8) }, (_, i) => ({
    name: `${group.name}-${i + 1}`,
    rows: group.rows.slice(i * 8, i * 8 + 8),
  })),
);
for (const { name, rows } of sheets) {
  const cards = await Promise.all(
    rows.map(
      async (m) =>
        `<figure><figcaption>${m.name}</figcaption><img src="data:image/png;base64,${(await readFile(`${reviewRoot}/final/${m.name}`)).toString('base64')}"></figure>`,
    ),
  );
  await page.setContent(
    `<html><style>body{margin:0;background:#e7e7e7;font:14px system-ui}h1{font-size:24px;margin:20px}main{display:grid;grid-template-columns:repeat(${rows.length === 7 ? 7 : 4},minmax(0,1fr));gap:12px;padding:12px}figure{margin:0;min-width:0;background:white}figcaption{padding:8px;overflow-wrap:anywhere}img{display:block;width:100%;height:auto}</style><h1>${name} · actual screenshot inspection</h1><main>${cards.join('')}</main></html>`,
  );
  await page.screenshot({ path: `${directory}/${name}.png`, fullPage: true });
}
await browser.close();
await writeFile(
  `${directory}/sheets.json`,
  JSON.stringify(
    sheets.map(({ name, rows }) => ({ name, files: rows.map((r) => r.name) })),
    null,
    2,
  ),
);
console.log({ sheets: sheets.length });
