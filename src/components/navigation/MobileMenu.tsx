'use client';

import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import { useEffect, useRef, type ReactNode } from 'react';

/** Native nonmodal disclosure: useful without JS, no misleading dialog/focus trap. */
export function MobileMenu({ children, locale = 'ar' }: { children: ReactNode; locale?: Locale }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const focusWithin = useRef(false);

  useEffect(() => {
    const menu = details.current;
    if (!menu) return;
    const close = (restoreFocus = false) => {
      if (!menu.open) return;
      menu.open = false;
      if (restoreFocus) summary.current?.focus();
    };
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        close(true);
      }
    };
    const pointerdown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.contains(event.target)) {
        focusWithin.current = false;
        close();
      }
    };
    const media = matchMedia('(min-width: 70rem)');
    const resize = () => {
      if (media.matches) {
        // CSS may hide the disclosure and clear activeElement before this callback runs.
        const hadFocus = focusWithin.current || menu.contains(document.activeElement);
        close();
        if (hadFocus)
          menu.closest('header')?.querySelector<HTMLAnchorElement>('.header-brand')?.focus();
        focusWithin.current = false;
      }
    };
    document.addEventListener('keydown', keydown);
    document.addEventListener('pointerdown', pointerdown);
    media.addEventListener('change', resize);
    return () => {
      document.removeEventListener('keydown', keydown);
      document.removeEventListener('pointerdown', pointerdown);
      media.removeEventListener('change', resize);
    };
  }, []);

  return (
    <details
      className="mobile-menu"
      ref={details}
      onFocus={() => {
        focusWithin.current = true;
      }}
      onBlur={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          focusWithin.current = false;
          event.currentTarget.open = false;
        }
      }}
    >
      <summary
        ref={summary}
        aria-label={labels(locale).menuName}
        aria-controls="mobile-global-navigation"
      >
        <span className="menu-toggle-label">{labels(locale).menu}</span>
        <span className="menu-toggle-lines" aria-hidden="true" />
      </summary>
      <div
        className="mobile-menu-panel"
        id="mobile-global-navigation"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest('a') && details.current)
            details.current.open = false;
        }}
      >
        <nav aria-label={labels(locale).mobileNavigation}>{children}</nav>
      </div>
    </details>
  );
}
