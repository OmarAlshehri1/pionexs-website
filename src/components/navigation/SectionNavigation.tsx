'use client';

import { useEffect, useState } from 'react';
import type { PageSection } from '@/content/types';
import { activeSectionId } from '@/lib/section-navigation';

export function SectionNavigation({ sections }: { sections: readonly PageSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const targets = sections.flatMap(({ id }) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    const update = () =>
      setActive(
        activeSectionId(
          targets.map((target) => ({
            id: target.id,
            top: target.getBoundingClientRect().top,
            bottom: target.getBoundingClientRect().bottom,
          })),
          window.innerHeight,
        ),
      );
    const observer = new IntersectionObserver(update, {
      rootMargin: '0px 0px -25% 0px',
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
    });
    targets.forEach((target) => observer.observe(target));
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [sections]);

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
          <span className="rail-progress-rule" />
          <span>{String(sections.length).padStart(2, '0')}</span>
        </p>
        <ul>{links}</ul>
        <a className="rail-return" href="#introduction" aria-label="العودة إلى بداية الصفحة">
          ↑
        </a>
      </nav>
      <nav className="mobile-section-index" aria-label="أقسام الصفحة للجوال">
        <ul>{links}</ul>
      </nav>
    </>
  );
}
