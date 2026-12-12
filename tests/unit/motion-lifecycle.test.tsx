import { act, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { HomeMotion } from '@/motion/HomeMotion';

const originalAnimate = Object.getOwnPropertyDescriptor(Element.prototype, 'animate');
const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts');
afterEach(() => {
  vi.unstubAllGlobals();
  if (originalAnimate) Object.defineProperty(Element.prototype, 'animate', originalAnimate);
  else Reflect.deleteProperty(Element.prototype, 'animate');
  if (originalFonts) Object.defineProperty(document, 'fonts', originalFonts);
  else Reflect.deleteProperty(document, 'fonts');
});

it('cancels effects and rejects queued observer deliveries after the page enhancement unmounts', () => {
  let delivery: IntersectionObserverCallback | undefined;
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }));
  vi.stubGlobal('requestAnimationFrame', () => 1);
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback) {
        delivery = callback;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: { ready: Promise.resolve() },
  });
  const cancel = vi.fn();
  const animate = vi.fn(() => ({ cancel, pause() {}, currentTime: 0 }));
  Object.defineProperty(Element.prototype, 'animate', { configurable: true, value: animate });
  const view = render(
    <div className="home-opening">
      <HomeMotion />
      <section data-motion-section>
        <h2 data-motion-item="heading">نبذة عنا</h2>
        <div className="hero-opening" />
        <div className="sculpture-stage">
          <span className="brand-symbol" />
        </div>
      </section>
    </div>,
  );
  const section = view.container.querySelector('section')!;
  expect(section.textContent).toContain('نبذة عنا');
  const started = animate.mock.calls.length;
  expect(started).toBeGreaterThan(0);
  view.unmount();
  expect(cancel).toHaveBeenCalledTimes(started);
  act(() =>
    delivery!(
      [
        {
          isIntersecting: true,
          target: section,
          boundingClientRect: section.getBoundingClientRect(),
          intersectionRect: section.getBoundingClientRect(),
          intersectionRatio: 1,
          rootBounds: null,
          time: 0,
        },
      ],
      {} as IntersectionObserver,
    ),
  );
  expect(animate).toHaveBeenCalledTimes(started);
  expect(section).not.toHaveAttribute('data-entered');
});
