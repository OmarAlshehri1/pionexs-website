import Link from 'next/link';
import { globalNavigation, navigationHref, routes, type RouteId } from '@/config/routes';

export function GlobalLinks({ current = 'home' }: { current?: RouteId | null }) {
  return (
    <ul className="global-links">
      {globalNavigation.map((id, index) => (
        <li key={id}>
          <Link
            prefetch={false}
            href={navigationHref(id)!}
            aria-current={current === id ? 'page' : undefined}
          >
            <span className="menu-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{routes[id].label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
