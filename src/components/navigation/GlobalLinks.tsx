import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import Link from 'next/link';
import { globalNavigation, navigationHref, type RouteId } from '@/config/routes';

export function GlobalLinks({
  current = 'home',
  locale = 'ar',
}: {
  current?: RouteId | null;
  locale?: Locale;
}) {
  return (
    <ul className="global-links">
      {globalNavigation
        .filter((id) => navigationHref(id, locale))
        .map((id, index) => (
          <li key={id}>
            <Link
              prefetch={false}
              href={navigationHref(id, locale)!}
              aria-current={current === id ? 'page' : undefined}
            >
              <span className="menu-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{labels(locale)[id]}</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
