/** Isolated loopback-only publication contract fixture; never part of the application/deployment.
 * Owner authorizes local indexability testing. This serves the unchanged local application,
 * replacing ONLY publication directives/canonicals with the intended, unapproved release state.
 */
import { createServer } from 'node:http';
const origin = 'http://127.0.0.1:3201';
const upstream = 'http://127.0.0.1:3100';
const canonical = 'https://pionexs.com';
const pages = [
  '/',
  '/about/',
  '/services/',
  '/contact/',
  '/1الشروط-والأحكام/',
  '/1سياسة-الخصوصية/',
];
createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method) || request.headers.host !== '127.0.0.1:3201') {
      response.writeHead(400).end();
      return;
    }
    const url = new URL(request.url, origin);
    if (url.origin !== origin) {
      response.writeHead(400).end();
      return;
    }
    const path = decodeURI(url.pathname).normalize('NFC');
    response.setHeader('X-Engineering-Fixture', 'unapproved-release-contract-only');
    response.setHeader('Cache-Control', 'no-store');
    if (path === '/robots.txt') {
      response.setHeader('Content-Type', 'text/plain');
      response.end(`User-agent: *\nAllow: /\nSitemap: ${canonical}/sitemap.xml\n`);
      return;
    }
    if (path === '/sitemap.xml') {
      response.setHeader('Content-Type', 'application/xml');
      response.end(
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${new URL(p, canonical).href}</loc></url>`).join('')}</urlset>`,
      );
      return;
    }
    if (
      !pages.includes(path) &&
      !path.startsWith('/_next/static/') &&
      !path.startsWith('/brand/')
    ) {
      response.writeHead(404).end();
      return;
    }
    const source = await fetch(new URL(url.pathname + url.search, upstream), {
      redirect: 'manual',
    });
    response.statusCode = source.status;
    for (const [key, value] of source.headers) {
      if (
        ![
          'x-robots-tag',
          'content-encoding',
          'content-length',
          'transfer-encoding',
          'connection',
          'cache-control',
        ].includes(key)
      )
        response.setHeader(key, value);
    }
    if (source.headers.get('content-type')?.includes('text/html')) {
      let body = await source.text();
      body = body.replace(
        /(<meta name="(?:robots|googlebot)" content=")[^"]+("\/>)/g,
        '$1index, follow$2',
      );
      body = body.replace(
        '</head>',
        `<link rel="canonical" href="${new URL(path, canonical).href}" /></head>`,
      );
      response.end(request.method === 'HEAD' ? '' : body);
    } else response.end(request.method === 'HEAD' ? '' : Buffer.from(await source.arrayBuffer()));
  } catch {
    response.writeHead(502).end('Local publication fixture unavailable');
  }
}).listen(3201, '127.0.0.1', () =>
  console.log(
    'Isolated publication fixture: http://127.0.0.1:3201 (unapproved release contract; main preview stays noindex)',
  ),
);
