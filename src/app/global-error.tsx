'use client';
import { ErrorRecovery } from '@/components/layout/ErrorRecovery';
import '@/styles/globals.css';
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>تعذّر عرض الصفحة | رواد القانون والصحة</title>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        <ErrorRecovery retry={retry} />
      </body>
    </html>
  );
}
