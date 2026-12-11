import { homeSections, arabicIntroduction } from './home';
import { defineSections } from '../types';

export const openingSections = defineSections(
  homeSections
    .filter(({ id }) => id === 'introduction' || id === 'contact')
    .map((section) => ({
      ...section,
      surface: section.id === 'contact' ? ('paper' as const) : ('forest' as const),
    })),
);

// Line divisions preserve the complete verified hero sentence, word for word.
export const heroLines = [
  'بتكاتف هامات',
  'قانونية وطبية',
  'متخصصة',
  'نفتخر بتقديم الخدمات القانونية لكم.',
] as const;

export const heroSupport = arabicIntroduction.value.about.split('، تقدم')[0];
