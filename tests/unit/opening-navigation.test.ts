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
  it('keeps rebuilt navigation local and sends unrebuilt pages to exact verified live paths', () => {
    expect(navigationHref('home')).toBe('/');
    expect(navigationHref('about')).toBe('https://pionexs.com/about/');
    expect(navigationHref('services')).toBe('https://pionexs.com/services/');
    expect(navigationHref('contact')).toBe('https://pionexs.com/contact/');
    expect(navigationHref('privacy')).toBe(
      'https://pionexs.com/1%D8%B3%D9%8A%D8%A7%D8%B3%D8%A9-%D8%A7%D9%84%D8%AE%D8%B5%D9%88%D8%B5%D9%8A%D8%A9/',
    );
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
