import { randomBytes } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { currentPublication, isIndexablePath } from '@/config/publication';
import { localeAvailable } from '@/config/locales';
import { routes, publicPath, type RouteId } from '@/config/routes';
import { readEnvironment } from '@/config/environment';
import { contentSecurityPolicy } from '@/lib/security/headers';

export function proxy(request: NextRequest) {
  const nonce = randomBytes(24).toString('base64');
  const policy = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('x-site-locale', /^\/en(?:\/|$)/.test(request.nextUrl.pathname) ? 'en' : 'ar');
  // Next reads this request header to authorize its own SSR/hydration scripts.
  requestHeaders.set('Content-Security-Policy', policy);
  const english = /^\/en(?:\/|$)/.test(request.nextUrl.pathname);
  let path = request.nextUrl.pathname;
  try {
    path = decodeURIComponent(path).normalize('NFC');
  } catch {
    // Preserve malformed input for the unknown-route guard; never infer a valid route.
  }
  const normalized = path.endsWith('/') ? path : `${path}/`;
  const route = (Object.keys(routes) as RouteId[]).find((id) => routes[id].en === normalized);
  const unavailable =
    english &&
    (!localeAvailable('en') ||
      (readEnvironment().stage === 'production' && (!route || !publicPath(route, 'en'))));
  // Retain the existing Unicode legal-slug dispatcher, but route unknown single segments
  // through Next's native 404 rather than its page-thrown hydration-only fallback.
  const system =
    /^\/(?:robots\.txt|sitemap\.xml|page-sitemap\.xml|sitemap_index\.xml|wp-sitemap\.xml)\/?$/.test(
      path,
    );
  const unknownArabic =
    !english &&
    !system &&
    path.split('/').filter(Boolean).length === 1 &&
    !(Object.keys(routes) as RouteId[]).some((id) => routes[id].ar === normalized);
  const recovery = request.nextUrl.clone();
  recovery.pathname = '/_route-unavailable/recovery/';
  const response =
    unavailable || unknownArabic
      ? NextResponse.rewrite(recovery, { request: { headers: requestHeaders } })
      : NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(
    process.env.NODE_ENV === 'development'
      ? 'Content-Security-Policy-Report-Only'
      : 'Content-Security-Policy',
    policy,
  );
  response.headers.set('Cache-Control', 'private, no-store');
  const publication = currentPublication();
  // Unknown routes and unpublished locales remain protected even after a future release.
  if (!isIndexablePath(request.nextUrl.pathname, publication.paths))
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|brand/|media/|favicon.ico).*)'],
};
