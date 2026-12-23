import { readEnvironment } from './environment';
export type Locale = 'ar' | 'en';
export type ReviewStatus = 'published-source' | 'draft' | 'approved-translation';

export const locales = {
  ar: {
    language: 'ar',
    direction: 'rtl',
    label: 'العربية',
    contentApproved: true,
    reviewAvailable: true,
  },
  en: {
    language: 'en',
    direction: 'ltr',
    label: 'English',
    contentApproved: true,
    reviewAvailable: true,
  },
} as const;

export function documentAttributes(locale: Locale) {
  return { lang: locales[locale].language, dir: locales[locale].direction };
}

/** Production locales require explicit content approval; review locales can render outside production. */
export function localeAvailable(locale: Locale, stage = readEnvironment().stage) {
  return (
    locales[locale].contentApproved || (stage !== 'production' && locales[locale].reviewAvailable)
  );
}
