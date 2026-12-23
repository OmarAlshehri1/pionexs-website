import type { PracticeArea, SourcedContent } from '../types';

// Owner approved this translation on 23 December 2026; source claims remain preserved.
export const englishPracticeDraft = {
  locale: 'en',
  status: 'approved-translation',
  source: 'https://pionexs.com/services/',
  productionConfirmationRequired: false,
  value: [
    {
      id: 'civil',
      title: 'Civil and real estate matters',
      description: 'Legal support for civil disputes, real estate cases and financial claims.',
      servicesTitle: 'Civil and real estate matters',
      services: [
        'Civil rights claims',
        'Landlord and tenant disputes',
        'Real estate disputes',
        'Property damage claims',
        'Legal notarization',
      ],
    },
    {
      id: 'commercial',
      title: 'Commercial matters and business',
      description:
        'Specialist services for commercial disputes, corporate contracts and business solutions.',
      servicesTitle: 'Commercial matters and business',
      services: [
        'Small-business commercial claims',
        'Business and corporate matters',
        'Contracts and agreements',
        'Foreign investment',
        'Debt settlement',
      ],
    },
    {
      id: 'criminal',
      title: 'Criminal matters',
      description:
        'Legal representation in criminal proceedings, investigations and defense before the courts.',
      servicesTitle: 'Criminal matters',
      services: [
        'Criminal defense cases',
        'Legal professional malpractice claims',
        'Water damage claims',
        'Consumer protection cases',
        'Court advocacy and litigation',
      ],
      reviewNote: 'Water-damage item remains in the source criminal category pending owner review.',
    },
    {
      id: 'administrative',
      title: 'Administrative matters',
      description:
        'Administrative proceedings, challenges to government decisions and Board of Grievances judgments.',
      servicesTitle: 'Administrative matters and claims against government entities',
      services: [
        'Claims against government entities',
        'Institutional litigation',
        'Legal studies and reports',
        'Conciliation and amicable settlement',
        'International law',
      ],
    },
    {
      id: 'medical',
      title: 'Medical and healthcare matters',
      description:
        'Expertise in medical-error cases, healthcare establishment disputes and professional liability.',
      servicesTitle: 'Medical and healthcare matters',
      services: [
        'Medical-error case services',
        'Healthcare establishment services',
        'Claims concerning assistance for persons with disabilities',
        'Professional consultation',
        'Legal representation in medical matters',
      ],
    },
    {
      id: 'personal',
      title: 'Wills, estates and personal status',
      description: 'Handling wills and estates, family disputes and personal-status proceedings.',
      servicesTitle: 'Personal-status matters and wills',
      services: [
        'Will preparation',
        'Proceedings to establish the validity of a will',
        'Estates, wills and endowments',
        'Power-of-attorney and property claims',
        'Legal and Sharia consultation',
      ],
    },
  ],
} as const satisfies SourcedContent<readonly PracticeArea[]>;
