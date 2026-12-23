import 'server-only';
import type { Locale } from '@/config/locales';
import {
  arabicIntroduction,
  practiceAreas,
  homeSections,
  publishedStatistics,
  homeFooter,
} from './ar/home';
import { secondary, servicesOrder } from './ar/pages';
import { heroLines, heroSupport } from './ar/opening';
import { englishIntroductionDraft } from './en/home.draft';
import { englishPracticeDraft } from './en/practice.draft';
import englishSecondary from './en/secondary.draft.json';

/** Owner-approved bilingual content; publication remains controlled by the environment and route policy. */
export function localizedContent(locale: Locale) {
  const english = locale === 'en';
  const areas = english ? englishPracticeDraft.value : practiceAreas.value;
  const sectionLabels = [
    'Home',
    'About our firm',
    'Why choose our firm?',
    'Our legal practice',
    'How we work',
    'Contact us',
  ];
  return {
    home: english ? englishIntroductionDraft.value : arabicIntroduction.value,
    areas,
    serviceAreas: servicesOrder.map((id) => {
      const area = areas.find((a) => a.id === id);
      if (!area) throw new Error(`Missing practice: ${id}`);
      return area;
    }),
    secondary: english ? englishSecondary : secondary,
    heroLines: english
      ? [
          'Bringing together',
          'legal and medical',
          'expertise',
          'We are proud to provide you with legal services.',
        ]
      : heroLines,
    heroSupport: english
      ? 'PIONEERS law & healthcare is a Taif firm specializing in legal representation, legal consultation and notarization.'
      : `${heroSupport}.`,
    sections: homeSections.map((s, i) => ({ ...s, label: english ? sectionLabels[i]! : s.label })),
    statistics: english
      ? [
          { label: 'Legal consultations', value: '800+' },
          { label: 'Successful cases', value: '200+' },
          { label: 'Legal experience', value: '8+ years' },
        ]
      : publishedStatistics.value,
    footer: english
      ? {
          ...homeFooter.value,
          copyright: 'All rights reserved by PIONEERS law & healthcare (©2025)',
        }
      : homeFooter.value,
  };
}
