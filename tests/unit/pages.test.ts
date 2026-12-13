import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { secondary, pageSections, servicePageAreas } from '@/content/ar/pages';
import evidence from '@/content/ar/legal-provenance.json';
import drafts from '@/content/en/secondary.draft.json';
import { indexablePaths, indexingAuthorized } from '@/config/publication';
import { documentAttributes } from '@/config/locales';
import { navigationHref, routes, type RouteId } from '@/config/routes';
import { pageMetadata } from '@/lib/seo/metadata';

describe('six-page source preservation and publication', () => {
  it('preserves every normalized legal source block, including source identity and contact wording', () => {
    for (const id of ['terms', 'privacy'] as const) {
      const document = secondary.legal[id];
      const blocks = [
        document.intro,
        ...document.sections.flatMap((section) => [section.title, ...section.paragraphs]),
      ];
      expect(blocks.length).toBe(evidence[id].blocks);
      expect(createHash('sha256').update(blocks.join('\n')).digest('hex')).toBe(
        evidence[id].sha256,
      );
      expect(evidence[id].status).toBe(200);
      expect(drafts.legal[id].sections.map((s) => [s.id, s.paragraphs.length])).toEqual(
        document.sections.map((s) => [s.id, s.paragraphs.length]),
      );
    }
    expect(secondary.legal.privacy.intro).toContain('Pionexs');
    expect(secondary.legal.terms.intro).toContain('Pioneers law & healthcare');
  });
  it('retains source service-page order and all 30 subservices without inventing mission or vision', () => {
    expect(servicePageAreas.map((a) => a.id)).toEqual([
      'commercial',
      'civil',
      'criminal',
      'administrative',
      'medical',
      'personal',
    ]);
    expect(servicePageAreas.reduce((n, a) => n + a.services.length, 0)).toBe(30);
    expect(secondary.about.partners).toHaveLength(2);
    expect(secondary.about).not.toHaveProperty('mission');
    expect(drafts.about.paragraphs.length).toBe(secondary.about.paragraphs.length);
    expect(drafts.status).toBe('draft');
    expect(drafts.productionConfirmationRequired).toBe(true);
  });
  it('registers meaningful per-page sections and local routes while keeping review translations unapproved and indexing disabled', () => {
    for (const id of Object.keys(routes) as RouteId[]) {
      expect(navigationHref(id)).toBe(routes[id].ar);
      expect(navigationHref(id, 'en')).toBe(routes[id].en);
      expect(routes[id].published).toBe(false);
    }
    expect(pageSections.contact.map((s) => s.id)).toEqual(['channels', 'office']);
    expect(pageSections.services.map((s) => s.id)).toEqual(servicePageAreas.map((a) => a.id));
    expect(documentAttributes('ar')).toEqual({ lang: 'ar', dir: 'rtl' });
    expect(documentAttributes('en')).toEqual({ lang: 'en', dir: 'ltr' });
    expect(indexingAuthorized).toBe(false);
  });
  it('allows only implemented, published, indexable, approved entries in a future authorized sitemap', () => {
    const eligible = {
      path: '/',
      implemented: true,
      published: true,
      indexable: true,
      contentApproved: true,
    };
    const entries = [
      eligible,
      ...(['implemented', 'published', 'indexable', 'contentApproved'] as const).map((key, i) => ({
        ...eligible,
        path: `/excluded-${i}/`,
        [key]: false,
      })),
    ];
    expect(indexablePaths(entries, false)).toEqual([]);
    expect(indexablePaths(entries, true)).toEqual(['/']);
  });
  it('gives every Arabic page unique metadata while keeping preview canonical/alternates absent', () => {
    const metadata = (Object.keys(routes) as RouteId[]).map((id) => pageMetadata(id));
    expect(new Set(metadata.map((m) => m.title)).size).toBe(6);
    for (const m of metadata) {
      expect(m.description).toBeTruthy();
      expect(m.robots).toMatchObject({ index: false, follow: false });
      expect(m.alternates).toBeUndefined();
    }
  });
});
