import type { HomeCopy, SourcedContent } from '../types';

// Owner approved public publication of the reviewed translation on 23 December 2026.
export const englishIntroductionDraft = {
  locale: 'en',
  status: 'approved-translation',
  source: 'https://pionexs.com/',
  productionConfirmationRequired: false,
  value: {
    hero: 'Bringing together specialist legal and medical expertise, we are proud to provide you with legal services.',
    about:
      'PIONEERS law & healthcare is a law firm in Taif specializing in legal representation, legal consultation and notarization. It provides comprehensive legal services through a select team of lawyers, consultants, notaries and arbitrators, seeking to uphold justice to the highest standards. Recognizing the importance of specialization, it has established a dedicated department for medical-error cases, bringing lawyers and consultant physicians together to provide precise solutions informed by legal and medical expertise.',
    values: ['Trust', 'Justice', 'Commitment'],
    whyChoose:
      'We provide comprehensive legal services grounded in extensive experience and careful case assessment. Our firm brings together specialist lawyers and consultant doctors who combine legal knowledge with scientific expertise, offering clients precise solutions and a professional perspective across our fields of practice. Our considered approach supports a thorough understanding of case files and professional analysis aligned with Saudi laws and regulations, enabling us to provide reliable results and legal services that meet our clients’ expectations.',
    closing:
      'Let our experienced legal team handle your cases and represent you professionally before the judicial authorities.',
    process: [
      {
        title: 'Investigation and information gathering',
        description: 'Analyzing the case details and gathering the essential documents and facts.',
      },
      {
        title: 'Internal expertise and knowledge',
        description: 'Drawing on our specialist team’s expertise to examine every aspect.',
      },
      {
        title: 'Legal research and analysis',
        description:
          'Reviewing laws and regulations to identify the most suitable legal approaches.',
      },
      {
        title: 'Providing legal solutions',
        description:
          'Developing practical solutions and representing you professionally in pursuit of fair outcomes.',
      },
    ],
  },
} as const satisfies SourcedContent<HomeCopy>;
