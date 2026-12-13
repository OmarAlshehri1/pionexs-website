import { canonicalOrigin } from './site';
import { readEnvironment, type SiteEnvironment } from './environment';
import { locales, type Locale } from './locales';
import { routes, type RouteId } from './routes';

/** Code-reviewed release gate. Environment variables alone can never enable indexing. */
export const indexingAuthorized = false;
export type PublicationEntry = {
  path: string;
  implemented: boolean;
  published: boolean;
  indexable: boolean;
  contentApproved: boolean;
};
export function indexablePaths(entries: readonly PublicationEntry[], enabled: boolean) {
  if (!enabled) return [];
  const paths = entries
    .filter(
      (entry) => entry.implemented && entry.published && entry.indexable && entry.contentApproved,
    )
    .map((entry) => entry.path);
  if (
    paths.some((path) => !path.startsWith('/') || path.startsWith('//') || /[?#\\\s]/u.test(path))
  )
    throw new Error('Indexable paths must be local canonical paths.');
  return [...new Set(paths)];
}

/** Pure release contract: fixtures exercise the future state without enabling this application. */
export function publicationPolicy(
  environment: { stage: SiteEnvironment; origin: string },
  entries: readonly PublicationEntry[],
  authorized: boolean,
) {
  const paths = indexablePaths(
    entries,
    authorized && environment.stage === 'production' && environment.origin === canonicalOrigin,
  );
  return { paths, canIndex: paths.length > 0, origin: environment.origin };
}
export function currentPublication(env = readEnvironment()) {
  return publicationPolicy(
    env,
    (Object.keys(routes) as RouteId[]).flatMap((id) =>
      (Object.keys(locales) as Locale[]).map((locale) => ({
        path: routes[id][locale],
        implemented:
          routes[id].implemented && routes[id].implementedLocales.some((value) => value === locale),
        published: routes[id].published,
        indexable: routes[id].indexable,
        contentApproved:
          locales[locale].contentApproved &&
          routes[id].contentApproved &&
          (locale === 'ar' || routes[id].translationApproved),
      })),
    ),
    indexingAuthorized,
  );
}

/** Decode URL syntax once; encoded separators and double-encoded aliases are never promoted. */
export function isIndexablePath(pathname: string, paths: readonly string[]) {
  try {
    return paths.includes(decodeURI(pathname).normalize('NFC'));
  } catch {
    return false;
  }
}
