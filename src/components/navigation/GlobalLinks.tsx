import { globalNavigation, navigationHref, routes, type RouteId } from '@/config/routes';

export function GlobalLinks({ current = 'home' }: { current?: RouteId }) {
  return (
    <ul className="global-links">
      {globalNavigation.map((id, index) => (
        <li key={id}>
          <a href={navigationHref(id)} aria-current={current === id ? 'page' : undefined}>
            <span className="menu-number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span>{routes[id].label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
