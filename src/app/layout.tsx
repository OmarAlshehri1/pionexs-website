import '@/styles/corporate.css';
import { requestLocale } from '@/lib/i18n/request-locale';
import { documentAttributes } from '@/config/locales';
import { RouteFocus } from '@/components/navigation/RouteFocus';
import { connection } from 'next/server';
import { SkipLink } from '@/components/layout/SkipLink';
import { arabicFont, englishFont } from '@/styles/fonts';
import '@/styles/globals.css';
import { foundationMetadata } from '@/lib/seo/metadata';

export const generateMetadata = async () => foundationMetadata(await requestLocale());

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Per-request CSP nonces cannot be shared through prerendered/cached HTML.
  await connection();
  const locale = await requestLocale();
  return (
    <html
      {...documentAttributes(locale)}
      className={`corporate-site ${arabicFont.variable} ${englishFont.variable}`}
    >
      <body>
        <SkipLink locale={locale} />
        <RouteFocus />
        {children}
      </body>
    </html>
  );
}
