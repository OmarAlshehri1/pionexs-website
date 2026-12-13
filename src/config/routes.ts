import { readEnvironment } from './environment';
import { canonicalOrigin } from './site';
import { locales, localeAvailable, type Locale } from './locales';

export const routes = {
  home: {
    ar: '/',
    en: '/en/',
    label: 'الرئيسية',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
  about: {
    ar: '/about/',
    en: '/en/about/',
    label: 'نبذة عنا',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
  services: {
    ar: '/services/',
    en: '/en/services/',
    label: 'خدماتنا',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
  contact: {
    ar: '/contact/',
    en: '/en/contact/',
    label: 'تواصل معنا',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
  terms: {
    ar: '/1الشروط-والأحكام/',
    en: '/en/terms/',
    label: 'الشروط والأحكام',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
  privacy: {
    ar: '/1سياسة-الخصوصية/',
    en: '/en/privacy/',
    label: 'سياسة الخصوصية',
    implemented: true,
    implementedLocales: ['ar', 'en'],
    published: false,
    indexable: false,
    contentApproved: false,
    translationApproved: false,
  },
} as const;

export type RouteId = keyof typeof routes;
export const globalNavigation = [
  'home',
  'about',
  'services',
  'contact',
] as const satisfies readonly RouteId[];

export function publicPath(id: RouteId, locale: Locale): string | undefined {
  const route = routes[id];
  return locales[locale].contentApproved &&
    route.implemented &&
    route.implementedLocales.some((value) => value === locale) &&
    route.published &&
    route.contentApproved &&
    (locale === 'ar' || route.translationApproved)
    ? route[locale]
    : undefined;
}

export function publishedRoutes(locale: Locale) {
  return (Object.keys(routes) as RouteId[]).flatMap((id) => {
    const path = publicPath(id, locale);
    return path ? [{ id, path }] : [];
  });
}

/** Unrebuilt pages stay on the verified live site; no local placeholder routes. */
export function navigationHref(id: RouteId, locale: Locale = 'ar'): string | undefined {
  if (!localeAvailable(locale)) return undefined;
  if (locale === 'en' && readEnvironment().stage === 'production' && !publicPath(id, locale))
    return undefined;
  const route = routes[id];
  if (!route.implementedLocales.some((value) => value === locale)) return undefined;
  return route.implemented ? route[locale] : new URL(route[locale], canonicalOrigin).href;
}
