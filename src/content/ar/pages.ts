import records from './secondary.json' with { type: 'json' };
import { defineSections } from '../types';
import { practiceAreas } from './home';
import type { PageSection } from '../types';
import type { RouteId } from '@/config/routes';

export const secondary = records;
export const servicesOrder = [
  'commercial',
  'civil',
  'criminal',
  'administrative',
  'medical',
  'personal',
] as const;
export const servicePageAreas = servicesOrder.map((id) => {
  const area = practiceAreas.value.find((area) => area.id === id);
  if (!area) throw new Error(`Missing verified practice: ${id}`);
  return area;
});
export const pageSections = {
  about: defineSections([
    { id: 'profile', label: 'نبذة عنا' },
    { id: 'founders', label: 'الشركاء المؤسسون' },
    { id: 'team', label: 'فريق العمل' },
    { id: 'alliances', label: 'شركاء النجاح' },
  ]),
  services: defineSections(
    servicePageAreas.map((area) => ({ id: area.id, label: area.servicesTitle })),
  ),
  contact: defineSections([
    { id: 'channels', label: 'تواصل معنا' },
    { id: 'office', label: 'موقعنا' },
  ]),
  terms: defineSections(
    records.legal.terms.sections.map(({ id, title }) => ({ id, label: title })),
  ),
  privacy: defineSections(
    records.legal.privacy.sections.map(({ id, title }) => ({ id, label: title })),
  ),
} satisfies Partial<Record<RouteId, readonly PageSection[]>>;

export const pageEvidence = {
  about: {
    source: 'https://pionexs.com/about/',
    status: 'published-source',
    productionConfirmationRequired: false,
  },
  services: {
    source: 'https://pionexs.com/services/',
    additionalSource: 'https://pionexs.com/',
    status: 'published-source',
    productionConfirmationRequired: false,
  },
  contact: {
    source: 'https://pionexs.com/contact/',
    status: 'published-source',
    productionConfirmationRequired: false,
  },
  terms: {
    source: records.legal.terms.source,
    status: 'published-source',
    productionConfirmationRequired: false,
  },
  privacy: {
    source: records.legal.privacy.source,
    status: 'published-source',
    productionConfirmationRequired: false,
  },
} as const;
