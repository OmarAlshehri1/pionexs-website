'use client';
import { usePathname } from 'next/navigation';
import { labels } from '@/content/ui';
import { ErrorRecovery } from '@/components/layout/ErrorRecovery';
import '@/styles/globals.css';
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const locale = usePathname()?.startsWith('/en') ? 'en' : 'ar';
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <title>{labels(locale).error}</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        <ErrorRecovery retry={retry} locale={locale} />
      </body>
    </html>
  );
}
