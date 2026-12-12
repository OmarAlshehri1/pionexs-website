import { canonicalOrigin } from './site';
export type SiteEnvironment = 'local' | 'test' | 'preview' | 'production';

export function readEnvironment(env: Record<string, string | undefined> = process.env) {
  const stage = env.SITE_ENV ?? 'local';
  if (!['local', 'test', 'preview', 'production'].includes(stage)) {
    throw new Error('SITE_ENV must be local, test, preview or production.');
  }
  if (stage === 'production' && env.VERCEL_ENV && env.VERCEL_ENV !== 'production') {
    throw new Error(
      'Production settings cannot be used on a Vercel preview or development deployment.',
    );
  }
  let origin = env.APP_ORIGIN;
  // Vercel supplies its generated hostname at build and runtime. This is only
  // a preview-origin convenience; it cannot approve publication or production.
  if (!origin && stage === 'preview' && env.VERCEL === '1' && env.VERCEL_URL) {
    if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.vercel\.app$/i.test(env.VERCEL_URL)) {
      throw new Error('VERCEL_URL must be a generated Vercel deployment hostname.');
    }
    origin = `https://${env.VERCEL_URL}`;
  }
  const url = new URL(origin ?? 'http://localhost:3000');
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('APP_ORIGIN must be an origin without credentials, path, query or fragment.');
  }
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (
    url.protocol !== 'https:' &&
    !(url.protocol === 'http:' && loopback && ['local', 'test'].includes(stage))
  ) {
    throw new Error('APP_ORIGIN must use HTTPS outside local/test loopback.');
  }
  if (stage === 'production' && url.origin !== canonicalOrigin) {
    throw new Error('Production origin must be the verified canonical domain.');
  }
  return { stage: stage as SiteEnvironment, origin: url.origin };
}
