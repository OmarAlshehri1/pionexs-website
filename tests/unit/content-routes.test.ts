import { describe, expect, it } from 'vitest';
import { readEnvironment } from '@/config/environment';
import { publicPath, publishedRoutes, routes } from '@/config/routes';
import { defineSections } from '@/content/types';
import { publishedStatistics, practiceAreas } from '@/content/ar/home';
import { englishIntroductionDraft } from '@/content/en/home.draft';
import { englishPracticeDraft } from '@/content/en/practice.draft';
import { canonicalFor, approvedAlternates } from '@/lib/seo/metadata';

describe('content publication boundaries', () => {
  it('preserves the reviewed translation source and aligned service coverage', () => {
    expect(englishPracticeDraft.value.map((area) => area.id)).toEqual(
      practiceAreas.value.map((area) => area.id),
    );
    expect(
      englishPracticeDraft.value.reduce((count, area) => count + area.services.length, 0),
    ).toBe(30);
    expect(englishPracticeDraft.status).toBe('approved-translation');
    expect(englishPracticeDraft.productionConfirmationRequired).toBe(false);
  });
  it('registers exactly six approved public routes in each language', () => {
    expect(publishedRoutes('ar')).toHaveLength(6);
    expect(publishedRoutes('en')).toHaveLength(6);
    expect(publicPath('home', 'ar')).toBe('/');
    expect(publicPath('about', 'ar')).toBe('/about/');
    expect(publicPath('home', 'en')).toBe('/en/');
    expect(englishIntroductionDraft.status).toBe('approved-translation');
  });
  it('preserves the unusual existing legal slugs', () => {
    expect(routes.terms.ar).toBe('/1الشروط-والأحكام/');
    expect(routes.privacy.ar).toBe('/1سياسة-الخصوصية/');
  });
  it('retains owner-approved published statistics without computing new years', () => {
    expect(publishedStatistics.value.map((stat) => stat.value)).toEqual([
      '800+',
      '200+',
      '8+ سنوات',
    ]);
    expect(publishedStatistics.productionConfirmationRequired).toBe(false);
    expect(practiceAreas.value.find((area) => area.id === 'criminal')?.services).toContain(
      'دعاوى الأضرار الناجمة عن الماء',
    );
  });
  it('rejects duplicate/invalid section anchors instead of generating ambiguous navigation', () => {
    expect(() =>
      defineSections([
        { id: 'about', label: 'نبذة عنا' },
        { id: 'about', label: 'نبذة' },
      ]),
    ).toThrow();
    expect(() => defineSections([{ id: 'bad id', label: 'نبذة' }])).toThrow();
    expect(() => defineSections([{ id: 'about', label: ' ' }])).toThrow();
    expect(defineSections([{ id: 'about', label: 'نبذة عنا' }])).toHaveLength(1);
  });
});

describe('environment-aware SEO', () => {
  it('fails closed for insecure or credential-bearing deployment origins', () => {
    for (const origin of [
      'http://preview.example.com',
      'https://user:secret@example.com',
      'https://example.com/path',
      'javascript:alert(1)',
    ]) {
      expect(() => readEnvironment({ SITE_ENV: 'preview', APP_ORIGIN: origin })).toThrow();
    }
    expect(() =>
      readEnvironment({ SITE_ENV: 'production', APP_ORIGIN: 'https://preview.example.com' }),
    ).toThrow();
    expect(() => readEnvironment({ SITE_ENV: 'typo' })).toThrow();
  });
  it('permits local loopback only for local/test and emits canonicals only in approved production', () => {
    expect(readEnvironment({ APP_ORIGIN: 'http://localhost:3000' }).stage).toBe('local');
    expect(() =>
      readEnvironment({ SITE_ENV: 'preview', APP_ORIGIN: 'http://localhost:3000' }),
    ).toThrow();
    const production = readEnvironment({
      SITE_ENV: 'production',
      APP_ORIGIN: 'https://pionexs.com',
    });
    expect(canonicalFor('home', 'ar', production)).toBe('https://pionexs.com/');
    expect(canonicalFor('home', 'en', production)).toBe('https://pionexs.com/en/');
    expect(canonicalFor('home', 'ar', { ...production, stage: 'preview' })).toBeUndefined();
    expect(approvedAlternates('home', production.origin)).toEqual({});
  });
});
