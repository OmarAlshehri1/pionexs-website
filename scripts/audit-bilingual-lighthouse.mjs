import lighthouse from '../.tools/phase08-audit/node_modules/lighthouse/core/index.js';
import desktop from '../.tools/phase08-audit/node_modules/lighthouse/core/config/desktop-config.js';
import { launch } from '../.tools/phase08-audit/node_modules/chrome-launcher/dist/index.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { reviewRoot, origin, languages, reviewPages } from './final-review-config.mjs';
const directory = `${reviewRoot}/lighthouse`;
await mkdir(directory, { recursive: true });
const runs = Number(process.env.AUDIT_RUNS ?? 2);
if (!Number.isInteger(runs) || runs < 1 || runs > 3) throw Error('Invalid repeat count');
let summary = [];
try {
  summary = JSON.parse(await readFile(`${directory}/summary.json`, 'utf8'));
} catch {}
for (const locale of languages)
  for (const entry of reviewPages) {
    const id = `${locale}-${entry.id}`,
      path = entry[locale];
    if (process.env.AUDIT_ROUTES && !process.env.AUDIT_ROUTES.split(',').includes(id)) continue;
    for (const mode of ['mobile', 'desktop'])
      for (let run = 1; run <= runs; run++) {
        if (summary.some((row) => row.id === id && row.mode === mode && row.run === run)) continue;
        const chrome = await launch({
          ...(process.env.CHROME_PATH || process.platform === 'darwin'
            ? {
                chromePath:
                  process.env.CHROME_PATH ??
                  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              }
            : {}),
          chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
        });
        try {
          const result = await lighthouse(
            `${origin}${path}`,
            {
              port: chrome.port,
              output: ['html', 'json'],
              logLevel: 'error',
              onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
            },
            mode === 'desktop' ? desktop : undefined,
          );
          if (!result || result.lhr.runtimeError) {
            await writeFile(
              `${directory}/${id}-${mode}-${run}-runtime-error.json`,
              JSON.stringify(result?.lhr.runtimeError ?? { error: 'No report' }, null, 2),
            );
            throw Error(JSON.stringify(result?.lhr.runtimeError));
          }
          const stem = `${id}-${mode}-${run}`;
          await writeFile(`${directory}/${stem}.html`, result.report[0]);
          await writeFile(`${directory}/${stem}.json`, result.report[1]);
          const lhr = result.lhr;
          const metrics = Object.fromEntries(
            [
              'first-contentful-paint',
              'largest-contentful-paint',
              'speed-index',
              'total-blocking-time',
              'cumulative-layout-shift',
              'server-response-time',
              'interactive',
              'total-byte-weight',
            ].map((key) => [key, lhr.audits[key]?.numericValue ?? null]),
          );
          const row = {
            id,
            locale,
            path,
            mode,
            run,
            lighthouseVersion: lhr.lighthouseVersion,
            browser: lhr.environment.hostUserAgent,
            settings: lhr.configSettings,
            scores: Object.fromEntries(
              Object.entries(lhr.categories).map(([key, c]) => [key, Math.round(c.score * 100)]),
            ),
            metrics,
            warnings: lhr.runWarnings,
            failedAudits: Object.entries(lhr.audits)
              .filter(([, a]) => a.score !== null && a.score < 1)
              .map(([key, a]) => ({
                id: key,
                title: a.title,
                score: a.score,
                display: a.displayValue,
              })),
          };
          summary.push(row);
          await writeFile(`${directory}/summary.json`, JSON.stringify(summary, null, 2));
          console.log(JSON.stringify({ id, mode, run, scores: row.scores, metrics }));
        } finally {
          await chrome.kill();
        }
      }
  }
