import type { MetadataRoute } from 'next';
import { currentPublication } from '@/config/publication';
export default function sitemap(): MetadataRoute.Sitemap {
  const publication = currentPublication();
  return publication.paths.map((path) => ({ url: new URL(path, publication.origin).href }));
}
