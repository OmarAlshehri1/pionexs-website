export const reviewRoot = 'artifacts/final-bilingual';
export const origin = 'http://127.0.0.1:3100';
export const languages = ['ar', 'en'];
export const reviewWidths = [
  [320, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1440, 1000],
  [1920, 1080],
];
export const reviewPages = [
  {
    id: 'home',
    ar: '/',
    en: '/en/',
    sections: ['introduction', 'about', 'approach', 'practice', 'process', 'contact'],
  },
  {
    id: 'about',
    ar: '/about/',
    en: '/en/about/',
    sections: ['profile', 'founders', 'team', 'alliances'],
  },
  {
    id: 'services',
    ar: '/services/',
    en: '/en/services/',
    sections: ['commercial', 'civil', 'criminal', 'administrative', 'medical', 'personal'],
  },
  { id: 'contact', ar: '/contact/', en: '/en/contact/', sections: ['channels', 'office'] },
  {
    id: 'terms',
    ar: '/1الشروط-والأحكام/',
    en: '/en/terms/',
    sections: ['use', 'intellectual-property', 'contact'],
  },
  {
    id: 'privacy',
    ar: '/1سياسة-الخصوصية/',
    en: '/en/privacy/',
    sections: ['consent', 'information', 'rights'],
  },
];
