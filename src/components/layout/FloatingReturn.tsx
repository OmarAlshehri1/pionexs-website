'use client';

import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import { useEffect, useRef } from 'react';
import { subscribeScroll, type ScrollSample } from '@/motion/scroll';

type ReadingBox = { left: number; right: number; top: number; bottom: number };

export function FloatingReturn({ startId, locale = 'ar' }: { startId: string; locale?: Locale }) {
  const link = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const anchor = link.current;
    if (!anchor) return;
    let boxes: ReadingBox[] = [];
    let disposed = false;
    let right = 16;
    let bottom = 16;
    let latest: ScrollSample | undefined;
    const update = (sample: ScrollSample) => {
      latest = sample;
      const x = sample.width - right - 44;
      const y = sample.y + sample.height - bottom - 44;
      const overlaps = boxes.some(
        (box) => box.right > x - 4 && box.left < x + 48 && box.bottom > y - 4 && box.top < y + 48,
      );
      const travel = Math.max(0, sample.documentHeight - sample.height);
      const threshold = Math.min(Math.max(600, sample.height * 0.9), Math.max(180, travel * 0.5));
      anchor.hidden = sample.y < threshold || overlaps;
    };
    const measure = () => {
      if (disposed) return;
      const style = getComputedStyle(anchor);
      right = Number.parseFloat(style.right) || 16;
      bottom = Number.parseFloat(style.bottom) || 16;
      // Cache reading/action rectangles only after layout changes; scroll does no layout reads.
      boxes = Array.from(
        document.querySelectorAll<HTMLElement>(
          'main p, main h1, main h2, main h3, main a, main dt, main dd, main label, main li, footer p, footer h2, footer address, footer a:not(.floating-return), footer summary, footer button',
        ),
      )
        .filter((element) => element.checkVisibility())
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            left: rect.left,
            right: rect.right,
            top: rect.top + scrollY,
            bottom: rect.bottom + scrollY,
          };
        });
      if (latest) update(latest);
    };
    const observer = new ResizeObserver(measure);
    document.querySelectorAll('main, footer').forEach((element) => observer.observe(element));
    document.addEventListener('change', measure);
    document.addEventListener('toggle', measure, true);
    window.addEventListener('resize', measure);
    void document.fonts.ready.then(measure);
    measure();
    const unsubscribe = subscribeScroll(update);
    return () => {
      disposed = true;
      observer.disconnect();
      unsubscribe();
      document.removeEventListener('change', measure);
      document.removeEventListener('toggle', measure, true);
      window.removeEventListener('resize', measure);
    };
  }, []);
  return (
    <a
      ref={link}
      hidden
      className="floating-return"
      href={`#${startId}`}
      aria-label={locale === 'ar' ? 'العودة إلى البداية' : labels(locale).returnTop}
    >
      <span aria-hidden="true">↑</span>
    </a>
  );
}
