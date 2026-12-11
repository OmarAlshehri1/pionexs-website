import { routes, type RouteId } from '@/config/routes';
import { company } from '@/content/company';

export function organizationStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${company.canonicalOrigin}/#organization`,
    name: company.displayName.ar,
    alternateName: company.displayName.en,
    url: company.canonicalOrigin,
    telephone: company.contacts.phone.href.slice(4),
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

export function pageStructuredData(id: RouteId) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: routes[id].label,
    inLanguage: 'ar',
    url: new URL(routes[id].ar, company.canonicalOrigin).href,
  };
}
