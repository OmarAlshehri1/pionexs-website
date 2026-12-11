import type { Metadata } from 'next';
import { readEnvironment } from '@/config/environment';
import { locales, type Locale } from '@/config/locales';
import { routes, publicPath, type RouteId } from '@/config/routes';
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
  const title = company.displayName.ar;
  const description = 'الموقع التعريفي لرواد القانون والصحة في الطائف.';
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

export const pageDescriptions: Record<RouteId, string> = {
  home: 'رواد القانون والصحة شركة محاماة في الطائف متخصصة في المحاماة والاستشارات القانونية والتوثيق.',
  about: 'تعرف على رواد القانون والصحة في الطائف والشركاء المؤسسين وفريق العمل ومنهجية المكتب.',
  services:
    'خدمات رواد القانون والصحة في القضايا التجارية والمدنية والجنائية والإدارية والطبية والأحوال الشخصية.',
  contact:
    'تواصل مع رواد القانون والصحة عبر الهاتف 0504161167 أو البريد inf@pionexs.com، واطلع على موقع المكتب في الطائف.',
  terms: 'الشروط والأحكام المنشورة لاستخدام موقع رواد القانون والصحة.',
  privacy: 'سياسة الخصوصية المنشورة وبيانات التواصل الخاصة بموقع رواد القانون والصحة.',
};
export function pageMetadata(id: RouteId): Metadata {
  const title = `${routes[id].label} | ${company.displayName.ar}`;
  const description = pageDescriptions[id];
  const canonical = canonicalFor(id, 'ar');
  return {
    ...foundationMetadata(),
    title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: 'website',
      locale: 'ar_SA',
      title,
      description,
      siteName: company.displayName.ar,
    },
  };
}
