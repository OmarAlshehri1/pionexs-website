import { requestLocale } from '@/lib/i18n/request-locale';
import { headers } from 'next/headers';
import type { RouteId } from '@/config/routes';
import { pageStructuredData, serializeStructuredData } from '@/lib/seo/structured-data';
export async function PageStructuredData({ page }: { page: RouteId }) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: serializeStructuredData(pageStructuredData(page, await requestLocale())),
      }}
    />
  );
}
