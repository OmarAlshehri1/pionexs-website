import { describe, it, expect } from 'vitest';
import { activeSectionId } from '@/lib/section-navigation';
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
  it('keeps all six rebuilt Arabic routes local and English drafts unavailable', () => {
    expect(navigationHref('home')).toBe('/');
    expect(navigationHref('about')).toBe('/about/');
    expect(navigationHref('services')).toBe('/services/');
    expect(navigationHref('contact')).toBe('/contact/');
    expect(navigationHref('privacy')).toBe('/1سياسة-الخصوصية/');
    expect(navigationHref('home', 'en')).toBeUndefined();
  });
  it('updates to the latest section entering the reading area and recovers when scrolling up', () => {
    expect(
      activeSectionId(
        [
          { id: 'introduction', top: 112, bottom: 1000 },
          { id: 'contact', top: 1000, bottom: 1448 },
        ],
        1000,
      ),
    ).toBe('introduction');
    expect(
      activeSectionId(
        [
          { id: 'introduction', top: -336, bottom: 552 },
          { id: 'contact', top: 552, bottom: 1000 },
        ],
        1000,
      ),
    ).toBe('contact');
    expect(
      activeSectionId(
        [
          { id: 'introduction', top: -10, bottom: 878 },
          { id: 'contact', top: 878, bottom: 1326 },
        ],
        1000,
      ),
    ).toBe('introduction');
    expect(activeSectionId([{ id: 'contact', top: -1500, bottom: -300 }], 1000)).toBe('contact');
    expect(activeSectionId([], 1000)).toBeUndefined();
  });
});
