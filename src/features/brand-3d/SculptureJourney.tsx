'use client';
import { useEffect } from 'react';
import { subscribeScroll } from '@/motion/scroll';
import { advanceSpring, clampJourney, type Spring } from './journey-transition';
type Anchor = { x: number; y: number; width: number; height: number; id: string };
type Pose = { x: number; y: number; scale: number; opacity: number; progress: number };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** One persistent native effect, measured reservations, and interruptible visual-only motion.
 * Document-space positioning follows compositor scrolling immediately, before the next JS frame.
 * No style attributes or React frame state.
 */
export function SculptureJourney() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home-journey');
    const layer = root?.querySelector<HTMLElement>('.journey-layer');
    const stage = layer?.querySelector<HTMLElement>('.brand-presentation');
    if (!root || !layer || !stage) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let anchors: Anchor[] = [];
    let boxes: { left: number; right: number; top: number; bottom: number }[] = [];
    let animation: Animation | undefined;
    let frame = 0,
      stamp = 0,
      baseWidth = 1,
      baseHeight = 1,
      documentHeight = 1;
    let mobile = false,
      disposed = false,
      activeId = '';
    let fontsReady = false;
    let lastInput = performance.now();
    let springs: Record<keyof Pose, Spring> | undefined;
    const targetPose = () => {
      const center = scrollY + innerHeight * 0.56;
      let current = anchors[0]!;
      let x = current.x,
        y: number,
        scale = 1;
      if (mobile) {
        current = anchors.reduce((a, b) =>
          Math.abs(b.y - center) < Math.abs(a.y - center) ? b : a,
        );
        const index = anchors.indexOf(current);
        x = current.x + (index % 2 ? -4 : 4);
        y = current.y;
        scale =
          Math.min(current.width / baseWidth, current.height / baseHeight) *
          (index === 0 ? 0.95 : 0.88);
      } else {
        const hold = (a: Anchor) => {
          const half = Math.min(baseHeight, a.height) / 2;
          return Math.max(a.y - a.height / 2 + half, Math.min(center, a.y + a.height / 2 - half));
        };
        y = hold(current);
        for (let i = 1; i < anchors.length; i++) {
          const next = anchors[i]!,
            previous = anchors[i - 1]!;
          const end = previous.y + previous.height / 2,
            start = next.y - next.height / 2;
          const t = clampJourney((center - end) / Math.max(1, start - end));
          if (center < end) continue;
          const crossing = clampJourney((t - 0.1) / 0.8);
          const ease = crossing * crossing * crossing * (crossing * (crossing * 6 - 15) + 10);
          x = mix(previous.x, next.x, ease);
          scale =
            Math.min(1, mix(previous.width, next.width, ease) / baseWidth) *
            (1 - 0.52 * Math.sin(t * Math.PI));
          current = t < 0.5 ? previous : next;
          y =
            center <= start
              ? mix(end - (baseHeight * scale) / 2, start + (baseHeight * scale) / 2, t)
              : hold(next);
        }
      }
      return {
        x,
        y,
        scale,
        opacity: 1,
        progress: clampJourney(scrollY / Math.max(1, documentHeight - innerHeight)),
        id: current.id,
      };
    };
    const draw = (now: number) => {
      frame = 0;
      if (disposed || document.hidden || !animation || !anchors.length) return;
      const target = targetPose();
      const dt = stamp ? Math.min((now - stamp) / 1000, 0.05) : 1 / 60;
      stamp = now;
      if (!springs) {
        springs = Object.fromEntries(
          ['x', 'y', 'scale', 'opacity', 'progress'].map((key) => [
            key,
            { value: target[key as keyof Pose], velocity: 0 },
          ]),
        ) as Record<keyof Pose, Spring>;
        activeId = target.id;
      }
      const relocating = mobile && activeId !== target.id;
      if (relocating && springs.opacity.value < 0.025) {
        // Change reservations only while invisible; the latest target wins after fast/reverse scroll.
        activeId = target.id;
        springs.x = { value: target.x, velocity: 0 };
        springs.y = { value: target.y, velocity: 0 };
        springs.scale = { value: target.scale * 0.78, velocity: 0 };
        springs.opacity = { value: 0, velocity: 0 };
      }
      const fading = mobile && activeId !== target.id;
      const previous = anchors.find((a) => a.id === activeId);
      const goal: Pose = {
        ...target,
        x: fading && previous ? previous.x : target.x,
        y: fading && previous ? previous.y : target.y,
        scale: fading ? target.scale * 0.76 : target.scale,
        opacity: fading ? 0 : 1,
      };
      let unsettled = false;
      for (const key of ['x', 'y', 'scale', 'opacity', 'progress'] as const) {
        const smoothing =
          key === 'opacity'
            ? fading
              ? 0.13
              : 0.2
            : key === 'progress'
              ? 0.3
              : mobile
                ? 0.27
                : 0.3;
        springs[key] = advanceSpring(springs[key], goal[key], dt, smoothing);
        if (
          Math.abs(springs[key].value - goal[key]) > (key === 'x' || key === 'y' ? 0.1 : 0.0008) ||
          Math.abs(springs[key].velocity) > 0.01
        )
          unsettled = true;
      }
      if (now - lastInput > 1450) {
        for (const key of ['x', 'y', 'scale', 'opacity', 'progress'] as const)
          springs[key] = { value: goal[key], velocity: 0 };
        unsettled = false;
      }
      if (
        !mobile &&
        Math.abs(springs.x.value - target.x) < 2 &&
        Math.abs(springs.y.value - target.y) < 2
      )
        activeId = target.id;
      const x = springs.x.value,
        y = springs.y.value,
        scale = springs.scale.value;
      // Enforce measured text clearance even after a fast interrupted desktop crossing.
      const halfW = baseWidth * scale * 0.36,
        halfH = baseHeight * scale * 0.44;
      const blocked = boxes.some(
        (b) =>
          b.left < x + halfW && b.right > x - halfW && b.top < y + halfH && b.bottom > y - halfH,
      );
      const opacity = blocked ? 0 : clampJourney(springs.opacity.value);
      const transform = `translate3d(${x - (baseWidth * scale) / 2}px,${y - (baseHeight * scale) / 2}px,0) scale(${scale})`;
      (animation.effect as KeyframeEffect).setKeyframes([
        { transform, opacity },
        { transform, opacity },
      ]);
      animation.currentTime = 0;
      stage.dataset.chapter = activeId;
      stage.dataset.journeyTarget = target.id;
      stage.dataset.journeyProgress = String(springs.progress.value);
      stage.dataset.journeyTransition = fading ? 'departing' : unsettled ? 'settling' : 'settled';
      stage.dispatchEvent(new Event('brandjourneyupdate'));
      if (unsettled || fading) frame = requestAnimationFrame(draw);
    };
    const schedule = () => {
      if (!frame && !disposed && !document.hidden && animation) frame = requestAnimationFrame(draw);
    };
    const measure = () => {
      if (disposed || !fontsReady) return;
      springs = undefined;
      lastInput = performance.now();
      cancelAnimationFrame(frame);
      frame = 0;
      stamp = 0;
      if (reduced.matches || !Element.prototype.animate) {
        animation?.cancel();
        animation = undefined;
        springs = undefined;
        delete root.dataset.journey;
        return;
      }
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
      boxes = Array.from(
        root.querySelectorAll<HTMLElement>(
          'main h1,main h2,main h3,main p,main li,main a,main dt,main dd,main label',
        ),
      )
        .filter((el) => el.checkVisibility())
        .map((el) => {
          const r = el.getBoundingClientRect();
          return {
            left: r.left - 4,
            right: r.right + 4,
            top: r.top + scrollY - 4,
            bottom: r.bottom + scrollY + 4,
          };
        });
      root.dataset.journey = mobile ? 'mobile' : 'desktop';
      baseWidth = stage.offsetWidth;
      baseHeight = stage.offsetHeight;
      documentHeight = document.documentElement.scrollHeight;
      if (!animation)
        try {
          animation = layer.animate([{ transform: 'none' }, { transform: 'none' }], {
            duration: 1000,
            fill: 'both',
          });
          animation.pause();
        } catch {
          delete root.dataset.journey;
          return;
        }
      schedule();
    };
    const observer = new ResizeObserver(measure);
    root
      .querySelectorAll('[data-sculpture-slot],.chapter-copy,.hero-title-group,.global-header')
      .forEach((el) => observer.observe(el));
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', measure);
    const visibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        stamp = 0;
      } else measure();
    };
    document.addEventListener('visibilitychange', visibility);
    void document.fonts.ready.then(() => {
      fontsReady = true;
      measure();
    });
    const unsubscribe = subscribeScroll(() => {
      lastInput = performance.now();
      schedule();
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      animation?.cancel();
      observer.disconnect();
      unsubscribe();
      window.removeEventListener('resize', measure);
      reduced.removeEventListener('change', measure);
      document.removeEventListener('visibilitychange', visibility);
      delete root.dataset.journey;
    };
  }, []);
  return null;
}
