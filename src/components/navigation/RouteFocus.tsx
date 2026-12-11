'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
/** Preserve initial/fragment focus and browser scroll; identify a newly selected page for keyboard users. */
export function RouteFocus() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (location.hash) return;
    const frame = requestAnimationFrame(() =>
      document.getElementById('main-content')?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
}
