import type { Metadata } from 'next';
import { readEnvironment } from '@/config/environment';
import { locales, type Locale } from '@/config/locales';
import { publicPath, type RouteId } from '@/config/routes';
import { company } from '@/content/company';

export function approvedAlternates(id: RouteId, origin: string) {
  return Object.fromEntries(
    (Object.keys(locales) as Locale[]).flatMap((locale) => {
      const path = publicPath(id, locale);
      return path ? [[locale, new URL(path, origin).href]] : [];
    }),
  );
}

export function canonicalFor(id: RouteId, locale: Locale, env = readEnvironment()) {
  const path = publicPath(id, locale);
  return env.stage === 'production' && path ? new URL(path, env.origin).href : undefined;
}

export function foundationMetadata(): Metadata {
  const env = readEnvironment();
  const title = `أسس الهوية | ${company.displayName.ar}`;
  const description =
    'معاينة محلية للخط والألوان والشعار الأصلي لرواد القانون والصحة، خلال مرحلة تأسيس الموقع.';
  return {
    metadataBase: new URL(env.origin),
    title,
    description,
    applicationName: company.displayName.en,
    icons: { icon: '/brand/symbol.svg' },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      type: 'website',
      locale: 'ar_SA',
      title,
      description,
      siteName: company.displayName.ar,
    },
    // No canonical/alternates/share image for an unpublished design study.
  };
}

export function homeMetadata(): Metadata {
  const base = foundationMetadata();
  const title = 'رواد القانون والصحة | المحاماة والاستشارات القانونية';
  const description =
    'رواد القانون والصحة شركة محاماة في الطائف متخصصة في المحاماة والاستشارات القانونية والتوثيق.';
  return { ...base, title, description, openGraph: { ...base.openGraph, title, description } };
}
