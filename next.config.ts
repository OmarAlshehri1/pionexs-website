import type { NextConfig } from 'next';
import { baselineHeaders } from './src/lib/security/headers';

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  trailingSlash: true,
  async redirects() {
    return ['/page-sitemap.xml', '/sitemap_index.xml', '/wp-sitemap.xml'].map((source) => ({
      source,
      destination: '/sitemap.xml',
      permanent: true,
    }));
  },
  async headers() {
    return [
      { source: '/:path*', headers: [...baselineHeaders] },
      ...['brand', 'media'].map((folder) => ({
        source: `/${folder}/:path*`,
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      })),
    ];
  },
  images: {
    remotePatterns: [],
    localPatterns: [{ pathname: '/brand/wordmark.webp', search: '' }],
    formats: ['image/avif', 'image/webp'],
    dangerouslyAllowSVG: false,
  },
};

export default nextConfig;
