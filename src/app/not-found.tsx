import { requestLocale } from '@/lib/i18n/request-locale';
import { labels } from '@/content/ui';
import { routes } from '@/config/routes';
import '@/styles/pages.css';
import Link from 'next/link';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
export default async function NotFound() {
  const locale = await requestLocale();
  const t = labels(locale);
  return (
    <div className="home-opening secondary-page page-not-found">
      <GlobalHeader current={null} />
      <main id="main-content" tabIndex={-1}>
        <section id="page-top" className="page-opening">
          <p className="chapter-index" aria-hidden="true">
            404
          </p>
          <h1>{t.notFound}</h1>
          <p>{t.notFoundText}</p>
          <nav className="directory-social" aria-label={t.recovery}>
            <Link href={routes.home[locale]}>{t.home}</Link>
            <Link href={routes.services[locale]}>{t.services}</Link>
          </nav>
        </section>
      </main>
      <SiteFooter startId="page-top" />
    </div>
  );
}
