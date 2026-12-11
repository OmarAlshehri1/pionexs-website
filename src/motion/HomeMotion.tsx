'use client';

import { useEffect } from 'react';
import { subscribeScroll } from './scroll';
import { motion, viewportProgress, clampProgress, type ChoreographyConcept } from './system';

type Scrub = {
  animation: Animation;
  top: number;
  height: number;
  element: HTMLElement;
  hero?: boolean;
};

/** SSR owns every word. Native animation effects never write a style attribute or hide content. */
export function HomeMotion({ concept = 'threshold' }: { concept?: ChoreographyConcept }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home-opening');
    if (!root || !Element.prototype.animate) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 767px), (pointer: coarse)');
    let release = () => {};
    function setup() {
      release();
      if (!root) return;
      root.dataset.choreography = concept;
      if (reduced.matches) {
        root.dataset.motion = 'reduced';
        return;
      }
      root.dataset.motion = 'active';
      const animations = new Set<Animation>();
      const scrubs: Scrub[] = [];
      let disposed = false;
      const animate = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
        if (disposed) return undefined;
        try {
          const animation = element.animate(frames, options);
          animations.add(animation);
          return animation;
        } catch {
          // Unsupported effects leave the server composition intact.
          return undefined;
        }
      };
      const duration = mobile.matches ? motion.mobileDuration : motion.duration;
      const stagger = mobile.matches ? motion.mobileStagger : motion.stagger;
      const observer = new IntersectionObserver(
        (entries) => {
          if (disposed) return;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            const container = entry.target as HTMLElement;
            container.dataset.entered = 'true';
            const items = container.querySelectorAll<HTMLElement>('[data-motion-item]');
            items.forEach((item, index) => {
              // Every starting state remains readable, including initialization/animation failure.
              const kind = item.dataset.motionItem;
              const distance = mobile.matches ? 10 : 26;
              const from =
                kind === 'value'
                  ? `translateX(${-distance}px)`
                  : kind === 'heading'
                    ? `translateX(${distance}px)`
                    : kind === 'figure'
                      ? 'scale(0.94)'
                      : `translateY(${distance / 2}px)`;
              const animation = animate(
                item,
                [
                  { transform: from, opacity: 0.78 },
                  { transform: 'none', opacity: 1 },
                ],
                { duration, delay: Math.min(index, 4) * stagger, easing: motion.ease },
              );
              if (!animation) return;
              animation.onfinish = () => {
                animations.delete(animation);
                animation.cancel();
              };
            });
          }
        },
        { threshold: 0, rootMargin: '0px 0px -8% 0px' },
      );
      root
        .querySelectorAll('[data-motion-section]')
        .forEach((section) => observer.observe(section));
      const addScrub = (element: HTMLElement, frames: Keyframe[], hero = false) => {
        const animation = animate(element, frames, {
          duration: motion.scrubDuration,
          fill: 'both',
        });
        if (!animation) return;
        animation.pause();
        animation.currentTime = 0;
        scrubs.push({ element, animation, top: 0, height: 0, hero });
      };
      const fallback = root.querySelector<HTMLElement>('.sculpture-stage .brand-symbol');
      if (fallback)
        addScrub(
          fallback,
          [
            {
              transform:
                'perspective(1400px) rotateX(3.15deg) rotateY(-14.9deg) rotateZ(-1.43deg) scale(1)',
            },
            {
              transform:
                concept === 'threshold'
                  ? `perspective(1400px) translateY(${mobile.matches ? 10 : 140}px) rotateX(10deg) rotateY(${mobile.matches ? -24 : -36.7}deg) rotateZ(0.57deg) scale(${mobile.matches ? 0.92 : 0.84})`
                  : `perspective(1400px) rotateX(-1.43deg) rotateY(${mobile.matches ? -0.6 : 22.3}deg) rotateZ(-3.7deg) scale(${mobile.matches ? 0.84 : 0.68})`,
            },
          ],
          true,
        );
      root
        .querySelectorAll<HTMLElement>('.process-stage-progress')
        .forEach((line) =>
          addScrub(line, [{ transform: 'scaleX(0.08)' }, { transform: 'scaleX(1)' }]),
        );
      root.querySelectorAll<HTMLElement>('.process-number').forEach((number) =>
        addScrub(number, [
          { opacity: 0.72, transform: 'scale(.9)' },
          { opacity: 1, transform: 'scale(1)' },
        ]),
      );
      root
        .querySelectorAll<HTMLElement>('.rail-progress-fill, .mobile-progress-fill')
        .forEach((line) =>
          addScrub(line, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }]),
        );
      const measure = () => {
        if (disposed) return;
        for (const scrub of scrubs) {
          const anchor = scrub.hero ? root.querySelector('.hero-opening')! : scrub.element;
          const rect = anchor.getBoundingClientRect();
          scrub.top = rect.top + scrollY;
          scrub.height = rect.height;
        }
      };
      const resize = new ResizeObserver(measure);
      root
        .querySelectorAll('section, .global-header, .mobile-section-index')
        .forEach((el) => resize.observe(el));
      window.addEventListener('resize', measure);
      void document.fonts.ready.then(measure);
      measure();
      const unsubscribe = subscribeScroll(({ y, height, documentHeight }) => {
        for (const scrub of scrubs) {
          const progress = scrub.element.matches('.rail-progress-fill, .mobile-progress-fill')
            ? clampProgress(y / Math.max(1, documentHeight - height))
            : scrub.hero
              ? clampProgress((y - scrub.top) / Math.max(1, scrub.height * 0.8))
              : viewportProgress(scrub.top, scrub.height, y, height);
          scrub.animation.currentTime = progress * motion.scrubDuration;
        }
      });
      const focus = (event: FocusEvent) => {
        if (!(event.target instanceof Element)) return;
        for (const animation of animations) {
          const target = (animation.effect as KeyframeEffect | null)?.target;
          if (
            target instanceof Element &&
            target.contains(event.target) &&
            !scrubs.some((s) => s.animation === animation)
          ) {
            animation.cancel();
            animations.delete(animation);
          }
        }
      };
      const visibility = () => {
        // Finish one-shot accents when hidden; scroll effects are paused and resume at actual scroll.
        if (document.hidden)
          for (const animation of animations)
            if (!scrubs.some((s) => s.animation === animation)) animation.finish();
      };
      root.addEventListener('focusin', focus);
      document.addEventListener('visibilitychange', visibility);
      release = () => {
        disposed = true;
        observer.disconnect();
        resize.disconnect();
        unsubscribe();
        animations.forEach((animation) => animation.cancel());
        root.removeEventListener('focusin', focus);
        window.removeEventListener('resize', measure);
        document.removeEventListener('visibilitychange', visibility);
        root
          .querySelectorAll('[data-entered]')
          .forEach((element) => element.removeAttribute('data-entered'));
        delete root.dataset.motion;
      };
    }
    setup();
    reduced.addEventListener('change', setup);
    mobile.addEventListener('change', setup);
    return () => {
      release();
      reduced.removeEventListener('change', setup);
      mobile.removeEventListener('change', setup);
      delete root.dataset.choreography;
      delete root.dataset.motion;
    };
  }, [concept]);
  return null;
}
