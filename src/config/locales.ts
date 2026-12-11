export type Locale = 'ar' | 'en';
export type ReviewStatus = 'published-source' | 'draft';

export const locales = {
  ar: { language: 'ar', direction: 'rtl', label: 'العربية', contentApproved: true },
  en: { language: 'en', direction: 'ltr', label: 'English', contentApproved: false },
} as const;
