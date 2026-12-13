import type { MetadataRoute } from 'next';
import { currentPublication } from '@/config/publication';
export default function robots(): MetadataRoute.Robots {
  const publication = currentPublication();
  return publication.canIndex
    ? {
        rules: {
          userAgent: '*',
          allow: publication.paths,
          disallow: [
            '/dev/',
            ...(publication.paths.some((path) => path.startsWith('/en/')) ? [] : ['/en/']),
          ],
        },
        sitemap: new URL('/sitemap.xml', publication.origin).href,
      }
    : { rules: { userAgent: '*', disallow: '/' } };
}
