import { readEnvironment } from './environment';
export type Locale = 'ar' | 'en';
export type ReviewStatus = 'published-source' | 'draft';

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
    contentApproved: false,
    reviewAvailable: true,
  },
} as const;

export function documentAttributes(locale: Locale) {
  return { lang: locales[locale].language, dir: locales[locale].direction };
}

/** English is available for authorized review, never silently promoted to production. */
export function localeAvailable(locale: Locale, stage = readEnvironment().stage) {
  return (
    locales[locale].contentApproved || (stage !== 'production' && locales[locale].reviewAvailable)
  );
}
