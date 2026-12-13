import { test, expect } from '@playwright/test';

async function settle(page: import('@playwright/test').Page) {
  const stage = page.locator('.brand-presentation');
  await expect(stage).toHaveAttribute('data-scene', /^(ready|unavailable)$/, { timeout: 20000 });
  return await stage.getAttribute('data-scene');
}

test('scene initializes under enforced CSP, remains bounded, interpolates and rests without idle frames', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.addInitScript(() => {
    (window as Window & { violations?: string[] }).violations = [];
    document.addEventListener('securitypolicyviolation', (event) => {
      (window as Window & { violations?: string[] }).violations!.push(event.violatedDirective);
    });
  });
  const response = await page.goto('/');
  expect(response?.headers()['content-security-policy']).not.toMatch(
    /unsafe-inline|unsafe-eval|blob:/,
  );
  const stage = page.locator('.brand-presentation');
  const before = await stage.boundingBox();
  const state = await settle(page);
  expect(await stage.boundingBox()).toEqual(before);
  if (state === 'ready') {
    const canvas = page.locator('.sculpture-canvas');
    expect(Number(await canvas.getAttribute('data-triangles'))).toBeLessThanOrEqual(30000);
    expect(Number(await canvas.getAttribute('data-calls'))).toBeLessThanOrEqual(20);
    expect(Number(await canvas.getAttribute('data-gpu-geometries'))).toBeGreaterThan(0);
    expect(Number(await canvas.getAttribute('data-gpu-textures'))).toBeGreaterThan(0);
    expect(
      await page.evaluate(() => performance.getEntriesByName('brand-environment').length),
    ).toBe(1);
    await expect(canvas).not.toHaveAttribute('style', /.+/);
    await page.waitForTimeout(900);
    await page.locator('.footer-preferences > summary').click();
    await page.locator('.scene-motion-control').click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.mouse.move(5, 150);
    await page.waitForTimeout(1700);
    // Capture the actual paused resting pose after the approved cinematic scroll response.
    // Keep the original return-to-pose precision and zero-idle-frame assertions below.
    await expect
      .poll(async () => {
        const before = await canvas.getAttribute('data-frames');
        await page.waitForTimeout(250);
        return (await canvas.getAttribute('data-frames')) === before;
      })
      .toBe(true);
    const initial = await canvas.getAttribute('data-pose');
    const box = (await stage.boundingBox())!;
    await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.2);
    await expect(canvas).not.toHaveAttribute('data-pose', initial!);
    await page.mouse.move(5, 150);
    await expect
      .poll(async () => {
        const pose = (await canvas.getAttribute('data-pose'))!.split(',').map(Number);
        const resting = initial!.split(',').map(Number);
        return Math.abs(pose[0]! - resting[0]!) + Math.abs(pose[1]! - resting[1]!);
      })
      .toBeLessThan(0.001);
    await page.waitForTimeout(300);
    const frames = await canvas.getAttribute('data-frames');
    await page.waitForTimeout(250);
    expect(await canvas.getAttribute('data-frames')).toBe(frames);
  } else
    test.info().annotations.push({
      type: 'capability',
      description: 'WebGL2 unavailable; static alternative exercised',
    });
  expect(errors).toEqual([]);
  expect(
    await page.evaluate(() => (window as Window & { violations?: string[] }).violations),
  ).toEqual([]);
});

test('unsupported WebGL keeps SVG and company content without fetching the scene', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      ...args: Parameters<typeof getContext>
    ) {
      if (String(args[0]).startsWith('webgl')) return null;
      return getContext.apply(this, args);
    } as typeof getContext;
  });
  await page.goto('/');
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'unavailable', {
    timeout: 10000,
  });
  expect(await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length)).toBe(
    0,
  );
  await expect(page.locator('.journey-layer .brand-symbol')).toBeVisible();
  await expect
    .poll(() => page.locator('.sculpture-stage').evaluate((el) => getComputedStyle(el).opacity))
    .toBe('1');
  await expect(page.locator('.hero-title')).toBeVisible();
});

test('context loss restores the SVG, stops frames and preserves navigation', async ({ page }) => {
  await page.goto('/');
  if ((await settle(page)) === 'ready') {
    await page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
      const context = canvas.getContext('webgl2');
      const extension = context?.getExtension('WEBGL_lose_context');
      if (extension) extension.loseContext();
      else canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
    });
    await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'failed');
    await expect
      .poll(() => page.locator('.sculpture-stage').evaluate((el) => getComputedStyle(el).opacity))
      .toBe('1');
    const frames = await page.locator('canvas').getAttribute('data-frames');
    await page.waitForTimeout(700);
    expect(await page.locator('canvas').getAttribute('data-frames')).toBe(frames);
  }
  await expect(page.locator('.hero-contact-link')).toHaveAttribute('href', 'tel:+966504161167');
});

test('reduced motion and data-saving preferences avoid loading graphics', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(1300);
  expect(await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length)).toBe(
    0,
  );
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'static');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'connection', {
      value: { saveData: true, addEventListener() {}, removeEventListener() {} },
    }),
  );
  await page.reload();
  await page.waitForTimeout(1300);
  expect(await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length)).toBe(
    0,
  );
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'static');
});

test('mobile scene is touch-safe, pauses offscreen and resumes after returning', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const stage = page.locator('.brand-presentation');
  await stage.scrollIntoViewIfNeeded();
  if ((await settle(page)) === 'ready') {
    const canvas = page.locator('canvas');
    await expect(canvas).toHaveAttribute('data-quality', /low/);
    await page.locator('.footer-preferences > summary').click();
    await page.locator('.scene-motion-control').click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(1700);
    await expect
      .poll(async () => {
        const before = await canvas.getAttribute('data-frames');
        await page.waitForTimeout(250);
        return (await canvas.getAttribute('data-frames')) === before;
      })
      .toBe(true);
    const pose = await canvas.getAttribute('data-pose');
    await stage.dispatchEvent('pointermove', { pointerType: 'touch', clientX: 30, clientY: 300 });
    expect(await canvas.getAttribute('data-pose')).toBe(pose);
    await page.setViewportSize({ width: 390, height: 450 });
    await page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }),
    );
    await page.waitForTimeout(700);
    const frames = await canvas.getAttribute('data-frames');
    await page.waitForTimeout(250);
    expect(await canvas.getAttribute('data-frames')).toBe(frames);
    await page.locator('[data-sculpture-slot=introduction]').scrollIntoViewIfNeeded();
    await expect(canvas).not.toHaveAttribute('data-frames', frames!);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('a failed deferred script preserves the SVG and usable document', async ({
  page,
  request,
}) => {
  const html = await (await request.get('/')).text();
  const initial = new Set(
    Array.from(
      html.matchAll(/<script[^>]+src="([^"]+)"/g),
      (match) => new URL(match[1]!, 'http://127.0.0.1:3100').pathname,
    ),
  );
  let blocked = 0;
  await page.route('**/_next/static/**/*.js', async (route) => {
    if (!initial.has(new URL(route.request().url()).pathname)) {
      blocked++;
      await route.abort();
    } else await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('.brand-presentation')).toHaveAttribute(
    'data-scene',
    /failed|unavailable/,
    { timeout: 20000 },
  );
  if ((await page.locator('.brand-presentation').getAttribute('data-scene')) === 'failed')
    expect(blocked).toBeGreaterThan(0);
  await expect(page.locator('.hero-title')).toBeVisible();
  await expect
    .poll(() => page.locator('.sculpture-stage').evaluate((el) => getComputedStyle(el).opacity))
    .toBe('1');
});

test('development sculpture comparisons remain unavailable in production', async ({ request }) => {
  expect((await request.get('/dev/sculpture/?pass=materials')).status()).toBe(404);
});

test('runtime motion preference changes release and replace the GPU canvas cleanly', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  if ((await settle(page)) === 'ready') {
    for (let cycle = 0; cycle < 2; cycle++) {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'static');
      await expect(page.locator('canvas')).not.toHaveAttribute('data-engine', /.+/);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'ready', {
        timeout: 20000,
      });
    }
  }
  expect(errors).toEqual([]);
});

test('initialized scene resizes across all nine approved widths without overflowing or moving content', async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.goto('/');
  if ((await settle(page)) !== 'ready') return;
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.waitForTimeout(100);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `initialized ${width}px`,
    ).toBe(true);
    const stage = (await page.locator('.brand-presentation').boundingBox())!;
    const canvas = (await page.locator('canvas').boundingBox())!;
    expect(canvas.width).toBeCloseTo(stage.width, 0);
    const viewport = (await page.locator('.sculpture-viewport').boundingBox())!;
    expect(canvas.height).toBeCloseTo(viewport.height, 0);
    expect(viewport.height - stage.height).toBeCloseTo(0, 0);
    expect(canvas.x).toBeGreaterThanOrEqual(0);
    expect(canvas.x + canvas.width).toBeLessThanOrEqual(width);
  }
});

test('document visibility suspends rendering and low-memory clients retain the SVG', async ({
  page,
}) => {
  await page.goto('/');
  if ((await settle(page)) === 'ready') {
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.mouse.move(1100, 330);
    const frames = await page.locator('canvas').getAttribute('data-frames');
    await page.waitForTimeout(300);
    expect(await page.locator('canvas').getAttribute('data-frames')).toBe(frames);
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, value: false });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expect(page.locator('canvas')).not.toHaveAttribute('data-frames', frames!);
  }
  await page.addInitScript(() => Object.defineProperty(navigator, 'deviceMemory', { value: 2 }));
  await page.reload();
  await page.waitForTimeout(1300);
  expect(await page.evaluate(() => performance.getEntriesByName('brand-scene-import').length)).toBe(
    0,
  );
  await expect(page.locator('.brand-presentation')).toHaveAttribute('data-scene', 'static');
});
