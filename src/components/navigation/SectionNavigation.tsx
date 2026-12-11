'use client';

import { useEffect, useRef, useState } from 'react';
import { subscribeScroll } from '@/motion/scroll';
import type { PageSection } from '@/content/types';
import { activeSectionId, type SectionPosition } from '@/lib/section-navigation';

export function SectionNavigation({ sections }: { sections: readonly PageSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const disclosure = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const targets = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    let positions: SectionPosition[] = [];
    let frame = 0;
    let needsMeasure = true;
    let disposed = false;
    const schedule = (measure = false) => {
      needsMeasure ||= measure;
      if (frame || disposed) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (needsMeasure)
          positions = targets.map((target) => {
            const { top, bottom } = target.getBoundingClientRect();
            return { id: target.id, top: top + y, bottom: bottom + y };
          });
        needsMeasure = false;
        // Scroll reads only scrollY and cached document positions; no repeated layout queries.
        setActive(
          activeSectionId(
            positions.map(({ id, top, bottom }) => ({ id, top: top - y, bottom: bottom - y })),
            window.innerHeight,
          ),
        );
      });
    };
    const scroll = () => schedule();
    const measure = () => schedule(true);
    const resize = new ResizeObserver(measure);
    targets.forEach((target) => resize.observe(target));
    const header = document.querySelector('.global-header');
    if (header) resize.observe(header);
    if (disclosure.current) resize.observe(disclosure.current);
    const outside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        disclosure.current &&
        !disclosure.current.contains(event.target)
      )
        disclosure.current.open = false;
    };
    const unsubscribe = subscribeScroll(scroll);
    window.addEventListener('resize', measure);
    window.addEventListener('hashchange', measure);
    document.addEventListener('pointerdown', outside);
    void document.fonts.ready.then(measure);
    measure();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      unsubscribe();
      window.removeEventListener('resize', measure);
      window.removeEventListener('hashchange', measure);
      document.removeEventListener('pointerdown', outside);
    };
  }, [sections]);

  if (!sections.length) return null;
  const index = Math.max(
    0,
    sections.findIndex(({ id }) => id === active),
  );
  const tone = sections[index]?.surface ?? 'forest';
  const links = sections.map(({ id, label }, item) => (
    <li key={id}>
      <a href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
        <span className="section-dot" aria-hidden="true" />
        <span className="section-number" aria-hidden="true">
          {String(item + 1).padStart(2, '0')}
        </span>
        <span>{label}</span>
      </a>
    </li>
  ));
  return (
    <>
      <nav className="section-rail" aria-label="أقسام الصفحة" data-tone={tone}>
        <p className="rail-progress" aria-hidden="true">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span className="rail-progress-rule">
            <span className="rail-progress-fill" />
          </span>
          <span>{String(sections.length).padStart(2, '0')}</span>
        </p>
        <ul>{links}</ul>
      </nav>
      <nav className="mobile-section-index" aria-label="أقسام الصفحة للجوال">
        <span className="mobile-page-progress" aria-hidden="true">
          <span className="mobile-progress-fill" />
        </span>
        <details
          ref={disclosure}
          className="mobile-section-disclosure"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}
          onBlur={(event) => {
            if (
              event.relatedTarget instanceof Node &&
              !event.currentTarget.contains(event.relatedTarget)
            )
              event.currentTarget.open = false;
          }}
        >
          <summary>
            <span>أقسام الصفحة</span>
            <span className="mobile-current-section">{sections[index]?.label}</span>
            <span className="mobile-current-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
            </span>
            <span className="section-disclosure-mark" aria-hidden="true">
              +
            </span>
          </summary>
          <ul
            onClick={(event) => {
              const link = event.target instanceof Element ? event.target.closest('a') : null;
              if (link && disclosure.current) {
                disclosure.current.open = false;
                document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
              }
            }}
          >
            {links}
          </ul>
        </details>
      </nav>
    </>
  );
}
