import { describe, expect, it } from 'vitest';
import {
  currentPublication,
  publicationPolicy,
  isIndexablePath,
  indexablePaths,
} from '@/config/publication';
import { readEnvironment } from '@/config/environment';
import { routes } from '@/config/routes';
import { approvedAlternates } from '@/lib/seo/metadata';
import { pageStructuredData, serializeStructuredData } from '@/lib/seo/structured-data';
const entry = {
  path: '/',
  implemented: true,
  published: true,
  indexable: true,
  contentApproved: true,
};
describe('production release contract', () => {
  it('requires separate code authorization, production environment and approved entries', () => {
    const environment = { stage: 'production', origin: 'https://pionexs.com' } as const;
    expect(publicationPolicy(environment, [entry], true).paths).toEqual(['/']);
    expect(publicationPolicy(environment, [entry], false).paths).toEqual([]);
    for (const stage of ['local', 'test', 'preview'] as const)
      expect(publicationPolicy({ ...environment, stage }, [entry], true).paths).toEqual([]);
    expect(
      publicationPolicy({ ...environment, origin: 'https://preview.example' }, [entry], true).paths,
    ).toEqual([]);
    for (const key of ['implemented', 'published', 'indexable', 'contentApproved'] as const)
      expect(publicationPolicy(environment, [{ ...entry, [key]: false }], true).paths).toEqual([]);
    expect(currentPublication(environment).paths).toHaveLength(12);
  });
  it('generates reciprocal canonical-language pairs only for indexable equivalents', () => {
    const environment = { stage: 'production', origin: 'https://pionexs.com' } as const;
    const entries = Object.values(routes).flatMap((route) => [
      { ...entry, path: route.ar },
      { ...entry, path: route.en },
    ]);
    const publication = publicationPolicy(environment, entries, true);
    expect(publication.paths).toHaveLength(12);
    for (const id of Object.keys(routes) as (keyof typeof routes)[]) {
      const route = routes[id];
      const expected = {
        ar: new URL(route.ar, environment.origin).href,
        en: new URL(route.en, environment.origin).href,
        'x-default': new URL(route.ar, environment.origin).href,
      };
      expect(approvedAlternates(id, environment.origin, publication.paths)).toEqual(expected);
      expect(approvedAlternates(id, environment.origin, [route.ar])).toEqual({ ar: expected.ar });
      expect(approvedAlternates(id, environment.origin, [])).toEqual({});
    }
  });
  it('fails closed on preview platform mismatch and ignores invented environment switches', () => {
    expect(() =>
      readEnvironment({
        SITE_ENV: 'production',
        VERCEL_ENV: 'preview',
        APP_ORIGIN: 'https://pionexs.com',
      }),
    ).toThrow();
    expect(
      currentPublication(
        readEnvironment({
          SITE_ENV: 'preview',
          APP_ORIGIN: 'https://pionexs.com',
          INDEXING_AUTHORIZED: 'true',
          NEXT_PUBLIC_INDEXING: 'true',
        }),
      ).paths,
    ).toEqual([]);
  });
  it('uses the generated HTTPS preview origin without authorizing publication', () => {
    for (const providerStage of ['preview', 'production']) {
      const env = readEnvironment({
        SITE_ENV: 'preview',
        VERCEL: '1',
        VERCEL_ENV: providerStage,
        VERCEL_URL: 'pionexs-review-example.vercel.app',
      });
      expect(env.origin).toBe('https://pionexs-review-example.vercel.app');
      expect(env.stage).toBe('preview');
      expect(currentPublication(env).paths).toEqual([]);
    }
    expect(
      readEnvironment({
        SITE_ENV: 'preview',
        VERCEL: '1',
        VERCEL_URL: 'ignored.vercel.app',
        APP_ORIGIN: 'https://approved-preview.example',
      }).origin,
    ).toBe('https://approved-preview.example');
  });
  it('rejects malformed generated origins and never uses them to infer production', () => {
    for (const host of [
      'https://x.vercel.app',
      'x.vercel.app/route',
      'user@x.vercel.app',
      'x.vercel.app:443',
      'x.vercel.app.evil.example',
      'pionexs.com',
      '-bad.vercel.app',
    ]) {
      expect(() =>
        readEnvironment({ SITE_ENV: 'preview', VERCEL: '1', VERCEL_URL: host }),
      ).toThrow();
    }
    expect(() => readEnvironment({ SITE_ENV: 'preview', VERCEL_URL: 'x.vercel.app' })).toThrow();
    expect(() =>
      readEnvironment({
        SITE_ENV: 'production',
        VERCEL: '1',
        VERCEL_ENV: 'production',
        VERCEL_URL: 'x.vercel.app',
      }),
    ).toThrow();
  });
  it('keeps canonical path matching safe for Arabic encoding and rejects redirect-like entries', () => {
    const paths = [routes.terms.ar];
    expect(isIndexablePath(encodeURI(routes.terms.ar), paths)).toBe(true);
    expect(isIndexablePath(routes.terms.ar.normalize('NFD'), paths)).toBe(true);
    expect(isIndexablePath(encodeURI(encodeURI(routes.terms.ar)), paths)).toBe(false);
    expect(isIndexablePath('/%ZZ/', paths)).toBe(false);
    for (const path of ['//evil.example/', 'https://evil.example/', '/x?y', '/x#y', '/x\\y'])
      expect(() => indexablePaths([{ ...entry, path }], true)).toThrow();
  });
});
describe('source-backed structured graph', () => {
  it('links unique stable entities and publishes exactly six real service descriptions', () => {
    for (const id of Object.keys(routes) as (keyof typeof routes)[]) {
      const graph = pageStructuredData(id)['@graph'];
      const encoded = serializeStructuredData(pageStructuredData(id));
      const ids = graph.map((node) => node['@id']);
      expect(new Set(ids).size).toBe(ids.length);
      expect(graph.filter((n) => n['@type'] === 'Service')).toHaveLength(id === 'services' ? 6 : 0);
      expect(JSON.parse(encoded)['@context']).toBe('https://schema.org');
      expect(encoded).not.toMatch(
        /aggregateRating|openingHours|priceRange|legalName|address|credential|reviewRating/,
      );
      expect(
        graph.some(
          (n) =>
            n['@type'] ===
            (id === 'about' ? 'AboutPage' : id === 'contact' ? 'ContactPage' : 'WebPage'),
        ),
      ).toBe(true);
    }
  });
});
