import { documentAttributes } from '@/config/locales';
import { RouteFocus } from '@/components/navigation/RouteFocus';
import { connection } from 'next/server';
import { SkipLink } from '@/components/layout/SkipLink';
import { arabicFont, englishFont } from '@/styles/fonts';
import '@/styles/globals.css';
import { foundationMetadata } from '@/lib/seo/metadata';

export const generateMetadata = foundationMetadata;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Per-request CSP nonces cannot be shared through prerendered/cached HTML.
  await connection();
  return (
    <html
      {...documentAttributes('ar')}
      className={`${arabicFont.variable} ${englishFont.variable}`}
    >
      <body>
        <SkipLink />
        <RouteFocus />
        {children}
      </body>
    </html>
  );
}
