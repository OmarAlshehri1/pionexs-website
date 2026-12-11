import type { SourcedContent } from '../types';

// Unapproved editorial translation. Never import this file into a public route.
export const englishIntroductionDraft = {
  locale: 'en',
  status: 'draft',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: true,
  value: {
    hero: 'Bringing together specialist legal and medical expertise, we are proud to provide you with legal services.',
    about:
      'PIONEERS law & healthcare is a law firm in Taif specializing in legal representation, legal consultation and notarization. Its team includes lawyers, consultants, notaries and arbitrators. A dedicated medical-error practice brings lawyers and consultant physicians together to provide advice informed by both legal and medical expertise.',
    values: ['Trust', 'Justice', 'Commitment'],
  },
} as const satisfies SourcedContent<{ hero: string; about: string; values: readonly string[] }>;
