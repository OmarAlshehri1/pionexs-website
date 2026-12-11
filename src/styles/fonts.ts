import localFont from 'next/font/local';

export const arabicFont = localFont({
  src: [
    { path: './fonts/tajawal-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/tajawal-bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-arabic',
  display: 'swap',
  preload: true,
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});

export const englishFont = localFont({
  src: [{ path: './fonts/manrope-variable.woff2', weight: '200 800', style: 'normal' }],
  variable: '--font-english',
  display: 'swap',
  preload: true,
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
