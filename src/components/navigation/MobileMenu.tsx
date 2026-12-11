'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Native nonmodal disclosure: useful without JS, no misleading dialog/focus trap. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const details = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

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
      if (event.target instanceof Node && !menu.contains(event.target)) close();
    };
    const media = matchMedia('(min-width: 70rem)');
    const resize = () => {
      if (media.matches) close();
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
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        ref={summary}
        aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
        aria-expanded={open}
        aria-controls="mobile-global-navigation"
      >
        <span className="menu-toggle-label">القائمة</span>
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
        <nav aria-label="التنقل الرئيسي للجوال">{children}</nav>
      </div>
    </details>
  );
}
