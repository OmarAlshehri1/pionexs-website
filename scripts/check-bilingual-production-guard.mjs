// Read-only loopback fixture: run the built app on 3120 with SITE_ENV=production.
import { writeFile } from 'node:fs/promises';
import { reviewRoot, reviewPages } from './final-review-config.mjs';
const rows = [];
for (const path of ['/', ...reviewPages.map((entry) => entry.en)]) {
  const response = await fetch(`http://127.0.0.1:3120${path}`);
  const body = await response.text();
  const row = {
    path,
    status: response.status,
    noindex: response.headers.get('x-robots-tag'),
    lang: body.match(/<html[^>]*lang="([^"]+)"/)?.[1],
    h1: body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, ''),
  };
  rows.push(row);
  if (
    row.status !== (path === '/' ? 200 : 404) ||
    row.lang !== 'ar' ||
    !row.noindex?.includes('noindex') ||
    (path !== '/' && !row.h1?.includes('الصفحة غير موجودة'))
  )
    throw Error(JSON.stringify(row));
}
await writeFile(
  `${reviewRoot}/production-review-gate.json`,
  JSON.stringify(
    {
      method:
        'Raw HTTP/HTML against an isolated actual-production environment on loopback 3120; no public deployment or flag changes',
      rows,
    },
    null,
    2,
  ),
);
console.log(rows.map(({ path, status }) => ({ path, status })));
