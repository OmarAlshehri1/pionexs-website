import type { MetadataRoute } from 'next';
import { readEnvironment } from '@/config/environment';
import { indexingAuthorized, indexablePaths } from '@/config/publication';
import { publishedRoutes } from '@/config/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const env = readEnvironment();
  return env.stage === 'production'
    ? indexablePaths(
        publishedRoutes('ar').map(({ path }) => ({
          path,
          implemented: true,
          published: true,
          indexable: true,
          contentApproved: true,
        })),
        indexingAuthorized,
      ).map((path) => ({ url: new URL(path, env.origin).href }))
    : [];
}
