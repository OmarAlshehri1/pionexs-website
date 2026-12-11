export type Locale = 'ar' | 'en';
export type ReviewStatus = 'published-source' | 'draft';

export const locales = {
  ar: { language: 'ar', direction: 'rtl', label: 'العربية', contentApproved: true },
  en: { language: 'en', direction: 'ltr', label: 'English', contentApproved: false },
} as const;

export function documentAttributes(locale: Locale) {
  return { lang: locales[locale].language, dir: locales[locale].direction };
}
