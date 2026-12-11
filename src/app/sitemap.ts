import type { MetadataRoute } from 'next';
import { readEnvironment } from '@/config/environment';
import { publishedRoutes } from '@/config/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const env = readEnvironment();
  return env.stage === 'production'
    ? publishedRoutes('ar').map(({ path }) => ({ url: new URL(path, env.origin).href }))
    : [];
}
