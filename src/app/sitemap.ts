import { routes, type RouteId } from '@/config/routes';
import { approvedAlternates } from '@/lib/seo/metadata';
import type { MetadataRoute } from 'next';
import { currentPublication } from '@/config/publication';
export default function sitemap(): MetadataRoute.Sitemap {
  const publication = currentPublication();
  return publication.paths.map((path) => {
    const id = (Object.keys(routes) as RouteId[]).find(
      (id) => routes[id].ar === path || routes[id].en === path,
    );
    return {
      url: new URL(path, publication.origin).href,
      ...(id
        ? {
            alternates: {
              languages: approvedAlternates(id, publication.origin, publication.paths),
            },
          }
        : {}),
    };
  });
}
