'use client';

import { useEffect } from 'react';
import { subscribeScroll } from '@/motion/scroll';

type Anchor = { x: number; y: number; width: number; height: number; id: string };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

/** A single paused native timeline moves the existing demand-rendered scene.
 * DOM anchors are measured only on layout changes, never on ordinary scroll frames.
 * Horizontal crossings happen in empty chapter thresholds, outside both copy columns.
 */
export function SculptureJourney() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home-journey');
    const layer = root?.querySelector<HTMLElement>('.journey-layer');
    const stage = layer?.querySelector<HTMLElement>('.brand-presentation');
    if (!root || !layer || !stage) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let anchors: Anchor[] = [];
    let stages: { element: HTMLElement; top: number; bottom: number }[] = [];
    let animation: Animation | undefined;
    let disposed = false;
    let mobile = false;
    let documentHeight = 1;
    let baseWidth = 1;
    let baseHeight = 1;
    const update = () => {
      if (!animation || !anchors.length) return;
      const center = scrollY + innerHeight * 0.56;
      for (const stage of stages) {
        if (center >= stage.top && center < stage.bottom)
          stage.element.dataset.stageActive = 'true';
        else delete stage.element.dataset.stageActive;
      }
      let current = anchors[0]!;
      let x = current.x,
        y: number,
        scale = 1;
      if (mobile) {
        // Narrow layouts retain natural document movement between compact reserved frames.
        current = anchors.reduce((a, b) =>
          Math.abs(b.y - center) < Math.abs(a.y - center) ? b : a,
        );
        const index = anchors.indexOf(current);
        x = current.x + (index % 2 ? -6 : 6);
        y = current.y;
        scale =
          Math.min(current.width / baseWidth, current.height / baseHeight) *
          (index === 0 ? 0.95 : 0.88);
      } else {
        for (let i = 1; i < anchors.length; i++) {
          const next = anchors[i]!;
          const previous = anchors[i - 1]!;
          const end = previous.y + previous.height / 2;
          const start = next.y - next.height / 2;
          const t = clamp((center - end) / Math.max(1, start - end));
          if (center >= end) {
            const smooth = t * t * (3 - 2 * t);
            x = mix(previous.x, next.x, smooth);
            scale =
              (mix(previous.width, next.width, smooth) / baseWidth) *
              (1 - 0.4 * Math.sin(t * Math.PI));
            current = t < 0.5 ? previous : next;
          }
        }
        y = Math.max(
          anchors[0]!.y - anchors[0]!.height / 2 + baseHeight / 2,
          Math.min(center, anchors.at(-1)!.y + anchors.at(-1)!.height / 2 - baseHeight / 2),
        );
      }
      const transform = `translate3d(${x - (baseWidth * scale) / 2}px,${y - scrollY - (baseHeight * scale) / 2}px,0) scale(${scale})`;
      // setKeyframes changes native effect data, never the CSP-prohibited style attribute.
      (animation.effect as KeyframeEffect).setKeyframes([{ transform }, { transform }]);
      animation.currentTime = 0;
      stage.dataset.chapter = current.id;
      stage.dataset.journeyProgress = String(
        clamp(scrollY / Math.max(1, documentHeight - innerHeight)),
      );
    };
    const measure = () => {
      if (disposed) return;
      animation?.cancel();
      animation = undefined;
      delete root.dataset.journey;
      if (reduced.matches || !Element.prototype.animate) return;
      mobile = matchMedia('(max-width: 767px)').matches || innerHeight < 500;
      anchors = Array.from(root.querySelectorAll<HTMLElement>('[data-sculpture-slot]')).map(
        (el) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left + r.width / 2,
            y: r.top + scrollY + r.height / 2,
            width: r.width,
            height: r.height,
            id: el.dataset.sculptureSlot!,
          };
        },
      );
      stages = Array.from(root.querySelectorAll<HTMLElement>('.process-stages li')).map(
        (element) => {
          const r = element.getBoundingClientRect();
          return { element, top: r.top + scrollY, bottom: r.bottom + scrollY };
        },
      );
      root.dataset.journey = mobile ? 'mobile' : 'desktop';
      documentHeight = document.documentElement.scrollHeight;
      baseWidth = stage.offsetWidth;
      baseHeight = stage.offsetHeight;
      try {
        animation = layer.animate([{ transform: 'none' }, { transform: 'none' }], {
          duration: 1000,
          fill: 'both',
        });
        animation.pause();
        root.dataset.journey = mobile ? 'mobile' : 'desktop';
        update();
      } catch {
        delete root.dataset.journey;
      }
    };
    const observer = new ResizeObserver(measure);
    root
      .querySelectorAll('[data-sculpture-slot], .chapter-copy, .hero-title-group')
      .forEach((el) => observer.observe(el));
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', measure);
    void document.fonts.ready.then(measure);
    measure();
    const unsubscribe = subscribeScroll(update);
    return () => {
      disposed = true;
      animation?.cancel();
      observer.disconnect();
      unsubscribe();
      window.removeEventListener('resize', measure);
      reduced.removeEventListener('change', measure);
      delete root.dataset.journey;
      stages.forEach(({ element }) => delete element.dataset.stageActive);
    };
  }, []);
  return null;
}
