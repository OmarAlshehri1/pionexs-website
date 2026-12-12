import { randomBytes } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { currentPublication, isIndexablePath } from '@/config/publication';
import { contentSecurityPolicy } from '@/lib/security/headers';

export function proxy(request: NextRequest) {
  const nonce = randomBytes(24).toString('base64');
  const policy = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  // Next reads this request header to authorize its own SSR/hydration scripts.
  requestHeaders.set('Content-Security-Policy', policy);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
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
  matcher: ['/((?!_next/static|_next/image|brand/|favicon.ico).*)'],
};
