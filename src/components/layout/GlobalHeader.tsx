import type { ReactNode } from 'react';
import type { RouteId } from '@/config/routes';
import { GlobalLinks } from '@/components/navigation/GlobalLinks';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { company } from '@/content/company';
import Link from 'next/link';

export function GlobalHeader({
  current = 'home',
  actions,
}: {
  current?: RouteId | null;
  actions?: ReactNode;
}) {
  return (
    <header className="global-header">
      <div className="header-line">
        <Link
          className="header-brand"
          href="/"
          aria-label={`${company.displayName.ar} — الصفحة الرئيسية`}
        >
          <span className="header-wordmark" aria-hidden="true" />
        </Link>
        {actions}
        <nav className="desktop-global-navigation" aria-label="التنقل الرئيسي">
          <GlobalLinks current={current} />
        </nav>
        <MobileMenu>
          <GlobalLinks current={current} />
        </MobileMenu>
      </div>
    </header>
  );
}
