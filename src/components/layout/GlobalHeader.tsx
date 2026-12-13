import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import type { ReactNode } from 'react';
import type { RouteId } from '@/config/routes';
import { GlobalLinks } from '@/components/navigation/GlobalLinks';
import { MobileMenu } from '@/components/navigation/MobileMenu';
import { company } from '@/content/company';
import Link from 'next/link';

export async function GlobalHeader({
  current = 'home',
  actions,
}: {
  current?: RouteId | null;
  actions?: ReactNode;
}) {
  const locale = await requestLocale();
  const t = labels(locale);
  return (
    <header className="global-header">
      <div className="header-line">
        <Link
          className="header-brand"
          href={locale === 'en' ? '/en/' : '/'}
          aria-label={`${company.displayName[locale]} — ${t.home}`}
        >
          <span className="header-wordmark" aria-hidden="true" />
        </Link>
        {actions}
        <nav className="desktop-global-navigation" aria-label={t.navigation}>
          <GlobalLinks current={current} locale={locale} />
        </nav>
        <div className="header-language">
          <LanguageSwitcher locale={locale} page={current ?? 'home'} />
        </div>
        <MobileMenu locale={locale}>
          <GlobalLinks current={current} locale={locale} />
          <LanguageSwitcher locale={locale} page={current ?? 'home'} />
        </MobileMenu>
      </div>
    </header>
  );
}
