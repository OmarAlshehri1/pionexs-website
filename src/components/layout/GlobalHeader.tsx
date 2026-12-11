import { GlobalLinks } from '@/components/navigation/GlobalLinks';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { company } from '@/content/company';
import Link from 'next/link';

export function GlobalHeader() {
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
        <nav className="desktop-global-navigation" aria-label="التنقل الرئيسي">
          <GlobalLinks />
        </nav>
        <MobileMenu>
          <GlobalLinks />
        </MobileMenu>
      </div>
    </header>
  );
}
