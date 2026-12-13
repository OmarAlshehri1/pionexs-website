import localFont from 'next/font/local';

export const arabicFont = localFont({
  src: [
    { path: './fonts/ibm-plex-arabic-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-arabic-medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-arabic-semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-arabic',
  display: 'swap',
  preload: false,
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
export const englishFont = localFont({
  src: [
    { path: './fonts/ibm-plex-latin-regular.woff2', weight: '400', style: 'normal' },
    { path: './fonts/ibm-plex-latin-medium.woff2', weight: '500', style: 'normal' },
    { path: './fonts/ibm-plex-latin-semibold.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-english',
  display: 'swap',
  preload: false,
  fallback: ['Arial'],
  adjustFontFallback: 'Arial',
});
