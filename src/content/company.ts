import { canonicalOrigin } from '@/config/site';
export const company = {
  displayName: { ar: 'رواد القانون والصحة', en: 'PIONEERS law & healthcare' },
  canonicalOrigin,
  source: 'https://pionexs.com/contact/',
  contacts: {
    phone: { display: '0504161167', href: 'tel:+966504161167', status: 'published-source' },
    email: {
      address: 'inf@pionexs.com',
      sourceHref: 'https://inf@pionexs.com/',
      href: 'mailto:inf@pionexs.com',
      review:
        'Phase 05 owner authorizes correct mail formatting; inf spelling preserved. Deliverability/preferred address awaits production confirmation.',
    },
    office: {
      city: 'الطائف',
      description: 'شارع الجيش مقابل الشركة السعودية للكهرباء',
      map: 'https://maps.app.goo.gl/paT2rMYyYnFp9enp6',
      review: 'Confirm pin/address consistency; no postcode, coordinates or hours inferred.',
    },
    social: {
      x: 'https://x.com/pioneers_00100',
      tiktok: 'https://www.tiktok.com/@pioneers_00100',
    },
    whatsapp: { status: 'unresolved', review: 'Do not infer number from telephone.' },
  },
  footerCredit: {
    label: { ar: 'تصميم وتطوير', en: 'Designed & Developed by' },
    name: 'VelonWeb',
    href: 'https://velonweb.com/',
    evidence:
      'Owner explicitly approved both credit labels and secure new-tab destination in Phase 05.',
  },
  legalIdentityReview: 'Registered entity form and English legal name remain unverified.',
} as const;
