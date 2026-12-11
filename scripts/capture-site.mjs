import { chromium, expect } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const origin = new URL(process.env.CAPTURE_ORIGIN ?? 'http://127.0.0.1:3100');
if (
  !['127.0.0.1', 'localhost', '[::1]'].includes(origin.hostname) ||
  !['http:', 'https:'].includes(origin.protocol)
)
  throw Error('Local review only.');
const directory = 'artifacts/phase07/final';
await mkdir(directory, { recursive: true });
const pages = [
  ['home', '/', 'الرئيسية'],
  ['about', '/about/', 'نبذة عنا'],
  ['services', '/services/', 'خدماتنا'],
  ['contact', '/contact/', 'تواصل معنا'],
  ['terms', '/1الشروط-والأحكام/', 'الشروط والأحكام'],
  ['privacy', '/1سياسة-الخصوصية/', 'سياسة الخصوصية'],
];
const files = [],
  recordings = [];
const browser = await chromium.launch({ channel: 'chrome' });
async function settle(page, graphics = false) {
  await page.evaluate(() => document.fonts.ready);
  if (graphics)
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
      timeout: 25000,
    });
  await page.waitForTimeout(900);
}
async function shot(page, name, label, group, options = {}) {
  await page.screenshot({ path: `${directory}/${name}.png`, ...options });
  files.push({ name: `${name}.png`, label, group });
}
async function scroll(page, end, speed = 600) {
  await page.evaluate(
    async ({ end, speed }) => {
      const start = scrollY,
        begin = performance.now(),
        duration = (Math.abs(end - start) / speed) * 1000;
      await new Promise((resolve) => {
        const tick = (time) => {
          const p = Math.min(1, (time - begin) / Math.max(1, duration));
          scrollTo({ top: start + (end - start) * p, behavior: 'instant' });
          if (p < 1) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });
    },
    { end, speed },
  );
}
if (process.env.CAPTURE_GALLERY_ONLY !== '1') {
  const context = await browser.newContext();
  const page = await context.newPage();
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
    await page.setViewportSize({ width, height });
    for (const [id, path, label] of pages) {
      await page.goto(origin.origin + path);
      await settle(page, id === 'home');
      await shot(
        page,
        `${id}-${width}`,
        `${label} · ${width} × ${height}`,
        'Page openings at nine widths',
      );
      if ([1440, 390].includes(width))
        await shot(
          page,
          `${id}-${width}-full`,
          `${label} · ${width}px complete page`,
          'Complete desktop and mobile pages',
          { fullPage: true },
        );
    }
    console.log(`Captured six pages at ${width}px`);
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [id, path] of pages.filter(([id]) => id !== 'home')) {
    await page.goto(origin.origin + path);
    await settle(page);
    const links = page.locator('.section-rail a');
    await links.nth(Math.min(1, (await links.count()) - 1)).click();
    await page.waitForTimeout(800);
    await shot(
      page,
      `${id}-section-index`,
      `${id}: actual page section and progress`,
      'Section navigation and keyboard',
    );
  }
  await page.goto(origin.origin + '/about/');
  await page.locator('.desktop-global-navigation a[href="/services/"]').focus();
  await shot(
    page,
    'keyboard-global',
    'Visible keyboard navigation focus',
    'Section navigation and keyboard',
  );
  await page.keyboard.press('Tab');
  await shot(page, 'keyboard-next', 'Sequential keyboard focus', 'Section navigation and keyboard');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin.origin + '/about/');
  await page.locator('.mobile-menu>summary').click();
  await page.waitForTimeout(450);
  await shot(page, 'mobile-global-menu', 'Shared global page menu', 'Mobile navigation');
  await page.locator('.mobile-menu-panel a[href="/services/"]').click();
  await page.locator('.mobile-section-disclosure>summary').click();
  await page.waitForTimeout(450);
  await shot(
    page,
    'mobile-service-index',
    'Six service destinations, no stale homepage labels',
    'Mobile navigation',
  );
  for (const [width, height] of [
    [1440, 1000],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(origin.origin + '/missing-review-page/');
    await settle(page);
    await shot(
      page,
      `404-${width}`,
      `Branded HTTP 404 · ${width}px`,
      'Recovery and static alternatives',
    );
  }
  await context.close();
  const reduced = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const rp = await reduced.newPage();
  for (const [id, path] of [
    ['home', '/'],
    ['services', '/services/'],
    ['privacy', '/1سياسة-الخصوصية/'],
  ]) {
    await rp.goto(origin.origin + path);
    await settle(rp);
    await shot(
      rp,
      `reduced-${id}`,
      `${id}: reduced-motion content`,
      'Recovery and static alternatives',
    );
  }
  await reduced.close();
  const enlarged = await browser.newContext({
    viewport: { width: 320, height: 740 },
    reducedMotion: 'reduce',
  });
  const ep = await enlarged.newPage();
  for (const [id, path] of pages) {
    await ep.goto(origin.origin + path);
    await ep.evaluate(() => {
      const style = document.createElement('style');
      style.nonce = document.querySelector('script').nonce;
      style.textContent = 'html{font-size:32px!important}';
      document.head.append(style);
    });
    await settle(ep);
    await shot(ep, `enlarged-${id}`, `${id}: 320px at 200% text`, 'Responsive edge cases');
  }
  await enlarged.close();
  const zoom = await browser.newContext({
    viewport: { width: 640, height: 450 },
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
  });
  const zp = await zoom.newPage();
  await zp.goto(origin.origin + '/1الشروط-والأحكام/');
  await settle(zp);
  await shot(
    zp,
    'zoom-equivalent-terms',
    '640 CSS px / DPR 2: 200% desktop zoom-equivalent reflow',
    'Responsive edge cases',
  );
  await zoom.close();
  const draft = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await draft.goto(new URL('artifacts/phase07/drafts/index.html', `file://${process.cwd()}/`).href);
  await shot(
    draft,
    'bilingual-draft',
    'Local-file bilingual review, unapproved English',
    'Unapproved translation review',
  );
  await draft
    .getByRole('heading', { name: 'Terms and conditions · LEGAL DRAFT', exact: true })
    .scrollIntoViewIfNeeded();
  await shot(
    draft,
    'bilingual-legal-draft',
    'Legal draft paired with unchanged Arabic source',
    'Unapproved translation review',
  );
  await draft.close();
  for (const [name, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: name === 'mobile',
      recordVideo: { dir: directory, size: { width, height } },
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const segments = [];
    await page.goto(origin.origin);
    await settle(page, true);
    for (let i = 0; i < pages.length; i++) {
      const [id, path, label] = pages[i];
      if (i > 0) {
        if (i < 4) {
          if (name === 'mobile') {
            await page.locator('.mobile-menu>summary').tap();
            await page.waitForTimeout(350);
            await page.locator(`.mobile-menu-panel a[href="${path}"]`).tap();
          } else await page.locator(`.desktop-global-navigation a[href="${path}"]`).click();
        } else {
          const link = page.locator('.footer-colophon a').filter({ hasText: label });
          if (name === 'mobile') await link.tap();
          else await link.click();
        }
        await page.waitForURL((url) => decodeURIComponent(url.pathname) === path);
        await page.waitForLoadState('domcontentloaded');
        await expect(page.locator('h1')).toHaveText(label);
        await settle(page);
      }
      await page.waitForTimeout(800);
      const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      const endY = pageHeight - height;
      const samples = [0];
      for (let y = Math.round(height * 0.7); y < endY; y += Math.round(height * 0.7)) {
        await scroll(page, y, name === 'mobile' ? 480 : 650);
        samples.push(y);
        await page.waitForTimeout(150);
      }
      await scroll(page, endY, name === 'mobile' ? 480 : 650);
      samples.push(endY);
      await page.waitForTimeout(900);
      segments.push({ page: id, path, viewport: height, pageHeight, endY, samples });
      console.log(`${name}: visited ${id}`);
    }
    const video = page.video();
    await context.close();
    await video.saveAs(`${directory}/walkthrough-${name}.webm`);
    recordings.push({
      name: `walkthrough-${name}.webm`,
      label: `${name}: real navigation through all six pages, source content and footer`,
      kind: 'site-tour',
      segments,
      errors,
    });
  }
  await writeFile(
    `${directory}/manifest.json`,
    JSON.stringify(
      { browser: browser.version(), createdAt: new Date().toISOString(), files, recordings },
      null,
      2,
    ),
  );
}
await browser.close();
const manifest = JSON.parse(await readFile(`${directory}/manifest.json`, 'utf8'));
manifest.documents = [
  { name: 'bilingual-review.html', label: 'Complete unapproved bilingual review' },
];
await writeFile(
  `${directory}/bilingual-review.html`,
  await readFile('artifacts/phase07/drafts/index.html', 'utf8'),
);
await writeFile(`${directory}/manifest.json`, JSON.stringify(manifest, null, 2));
const escape = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const groups = [...new Set(manifest.files.map((file) => file.group))];
await writeFile(
  `${directory}/index.html`,
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pionexs Phase 07 complete-site review</title><style>body{margin:0;background:#fff9f7;color:#224d3d;font:16px/1.6 system-ui}main{max-width:1280px;margin:auto;padding:40px 24px}h1{font-size:40px;font-weight:400}h2{margin-top:50px}a{color:inherit}nav{display:flex;flex-wrap:wrap;gap:16px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}figure{margin:0}img{width:100%;height:320px;object-fit:contain;background:#224d3d}video{width:100%;max-height:650px;background:#224d3d}figcaption{padding:8px 0}</style><main><h1>Pionexs · Phase 07</h1><p>All six verified Arabic pages. Original homepage threshold retained. English appears only as an explicitly unapproved local-file bilingual review. Captures are actual browser renders; publication, legal, contact, licensing and migration gates remain.</p><p><a href="bilingual-review.html">Open the complete unapproved bilingual review</a></p><nav>${groups.map((g, i) => `<a href="#group-${i}">${escape(g)}</a>`).join('')}<a href="#recordings">Walkthroughs</a></nav><h2 id="recordings">Complete desktop and mobile navigation</h2>${manifest.recordings.map((r) => `<figure><video controls preload="metadata" poster="home-${r.name.includes('mobile') ? '390' : '1440'}.png" src="${r.name}"></video><figcaption><a href="${r.name}">${escape(r.label)}</a></figcaption></figure>`).join('')}${groups
    .map(
      (g, i) =>
        `<section id="group-${i}"><h2>${escape(g)}</h2><div class="grid">${manifest.files
          .filter((f) => f.group === g)
          .map(
            (f) =>
              `<figure><a href="${f.name}"><img loading="lazy" src="${f.name}" alt="${escape(f.label)}"></a><figcaption>${escape(f.label)}</figcaption></figure>`,
          )
          .join('')}</div></section>`,
    )
    .join('')}</main></html>`,
);
await writeFile(
  `${directory}/README.txt`,
  `PHASE 07 COMPLETE SITE REVIEW\nOpen index.html. ${manifest.files.length} screenshots and two actual browser recordings.\nHome, About, Services, Contact, exact leading-1 Terms and Privacy URLs, page indices, menus, keyboard, reduced motion, enlarged text, zoom-equivalent reflow, branded 404 and unapproved bilingual review.\nEnglish is a local-file review document, not a production English application. Legal translation is unapproved. Physical devices, manual screen-reader speech, native browser-UI zoom and field CWV are not established by these captures.\nBrowser: installed Chrome ${manifest.browser}. No reference/private originals, unlicensed media or source code included.\n`,
);
console.log(
  `Gallery: ${manifest.files.length} screenshots / ${manifest.recordings.length} recordings`,
);
