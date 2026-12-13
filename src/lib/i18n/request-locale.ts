import 'server-only';
import { cache } from 'react';
import { headers } from 'next/headers';
import { localeAvailable } from '@/config/locales';
import type { Locale } from '@/config/locales';
/** Proxy overwrites this header from the URL; a visitor header cannot select the locale. */
export const requestLocale = cache(async (): Promise<Locale> =>
  (await headers()).get('x-site-locale') === 'en' && localeAvailable('en') ? 'en' : 'ar',
);
