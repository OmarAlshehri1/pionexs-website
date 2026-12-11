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
