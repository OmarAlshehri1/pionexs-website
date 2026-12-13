import type { Locale } from '@/config/locales';
import { labels } from '@/content/ui';
import { englishPracticeDraft } from '@/content/en/practice.draft';
import { routes, type RouteId } from '@/config/routes';
import { company } from '@/content/company';
import { servicePageAreas } from '@/content/ar/pages';

const origin = company.canonicalOrigin;
export function organizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: company.displayName.ar,
    alternateName: company.displayName.en,
    url: origin,
    logo: `${origin}/brand/wordmark.webp`,
    // Address, legalName, contact inconsistencies and credentials remain owner gates.
  } as const;
}
export function serializeStructuredData(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) throw new Error('Structured data must be serializable.');
  return json
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
export function pageStructuredData(id: RouteId, locale: Locale = 'ar') {
  const url = new URL(routes[id][locale], origin).href;
  const page = {
    '@type': id === 'about' ? 'AboutPage' : id === 'contact' ? 'ContactPage' : 'WebPage',
    '@id': `${url}#webpage`,
    name: id === 'home' ? company.displayName[locale] : labels(locale)[id],
    inLanguage: locale,
    url,
    isPartOf: { '@id': `${origin}/#website` },
    about: { '@id': `${origin}/#organization` },
    ...(id !== 'home' ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  };
  const { '@context': _context, ...organization } = organizationStructuredData();
  void _context;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: `${origin}/`,
        name: company.displayName[locale],
        alternateName: company.displayName.en,
        inLanguage: locale,
        publisher: { '@id': `${origin}/#organization` },
      },
      page,
      ...(id === 'home'
        ? []
        : [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: labels(locale).home,
                  item: new URL(routes.home[locale], origin).href,
                },
                { '@type': 'ListItem', position: 2, name: labels(locale)[id], item: url },
              ],
            },
          ]),
      ...(id === 'services'
        ? (locale === 'en' ? englishPracticeDraft.value : servicePageAreas).map((area) => ({
            '@type': 'Service',
            '@id': `${url}#${area.id}-service`,
            url: `${url}#${area.id}`,
            name: area.title,
            description: area.description,
            provider: { '@id': `${origin}/#organization` },
            mainEntityOfPage: { '@id': `${url}#webpage` },
          }))
        : []),
    ],
  };
}
