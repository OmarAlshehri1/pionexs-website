import { describe, it, expect } from 'vitest';
import { navigationHref } from '@/config/routes';
import { heroLines } from '@/content/ar/opening';
import { homeSections } from '@/content/ar/home';
import { arabicIntroduction } from '@/content/ar/home';

describe('opening content and navigation contracts', () => {
  it('preserves every word of the verified hero and registers the complete approved homepage section groups', () => {
    expect(heroLines.join(' ')).toBe(arabicIntroduction.value.hero);
    expect(homeSections.map(({ id }) => id)).toEqual([
      'introduction',
      'about',
      'approach',
      'practice',
      'process',
      'contact',
    ]);
  });
  it('keeps all six rebuilt Arabic routes local and English review routes available without publication', () => {
    expect(navigationHref('home')).toBe('/');
    expect(navigationHref('about')).toBe('/about/');
    expect(navigationHref('services')).toBe('/services/');
    expect(navigationHref('contact')).toBe('/contact/');
    expect(navigationHref('privacy')).toBe('/1سياسة-الخصوصية/');
    expect(navigationHref('home', 'en')).toBe('/en/');
  });
});
