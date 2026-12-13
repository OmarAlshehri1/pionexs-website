import 'server-only';
import { notFound } from 'next/navigation';
import { localeAvailable } from '@/config/locales';
import { publicPath, type RouteId } from '@/config/routes';
import { readEnvironment } from '@/config/environment';
import { HomeExperience } from '@/sections/home/HomeExperience';
import { AboutPage } from './AboutPage';
import { ServicesPage } from './ServicesPage';
import { ContactPage } from './ContactPage';
import { LegalPage } from './LegalPage';
import { PageStructuredData } from '@/components/seo/PageStructuredData';
/** Defense in depth; proxy routes unavailable English to the native routing-level 404. */
export function authorizeEnglishPage(id: RouteId) {
  if (!localeAvailable('en') || (readEnvironment().stage === 'production' && !publicPath(id, 'en')))
    notFound();
}
export function EnglishReviewPage({ page }: { page: RouteId }) {
  authorizeEnglishPage(page);
  if (page === 'home')
    return (
      <>
        <PageStructuredData page="home" />
        <HomeExperience />
      </>
    );
  if (page === 'about') return <AboutPage />;
  if (page === 'services') return <ServicesPage />;
  if (page === 'contact') return <ContactPage />;
  return <LegalPage document={page} />;
}
