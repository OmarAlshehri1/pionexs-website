import { arabicIntroduction } from './home';

// Line divisions preserve the complete verified hero sentence, word for word.
export const heroLines = [
  'بتكاتف هامات',
  'قانونية وطبية',
  'متخصصة',
  'نفتخر بتقديم الخدمات القانونية لكم.',
] as const;

export const heroSupport = arabicIntroduction.value.about.split('، تقدم')[0];
