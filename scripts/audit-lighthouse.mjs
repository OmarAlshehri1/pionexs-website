import lighthouse from '../.tools/phase08-audit/node_modules/lighthouse/core/index.js';
import desktop from '../.tools/phase08-audit/node_modules/lighthouse/core/config/desktop-config.js';
import { launch } from '../.tools/phase08-audit/node_modules/chrome-launcher/dist/index.js';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const phase = process.env.AUDIT_STAGE ?? 'final';
if (!['baseline', 'final', 'release-fixture'].includes(phase)) throw Error('Invalid stage');
const directory = `artifacts/phase08/lighthouse/${phase}`;
await mkdir(directory, { recursive: true });
const runs = Number(process.env.AUDIT_RUNS ?? (phase === 'baseline' ? 1 : 3));
if (!Number.isInteger(runs) || runs < 1 || runs > 5) throw Error('Invalid repeat count');
const scope = process.env.AUDIT_ROUTES?.split(',');
const prior = scope ? JSON.parse(await readFile(`${directory}/summary.json`, 'utf8')) : [];
const summary = prior.filter((row) => !scope.includes(row.id));
for (const [id, path] of [
  ['home', '/'],
  ['about', '/about/'],
  ['services', '/services/'],
  ['contact', '/contact/'],
  ['terms', '/1الشروط-والأحكام/'],
  ['privacy', '/1سياسة-الخصوصية/'],
]) {
  if (scope && !scope.includes(id)) continue;
  for (const mode of phase === 'release-fixture' ? ['desktop'] : ['mobile', 'desktop']) {
    for (let run = 1; run <= runs; run++) {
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
          `${phase === 'release-fixture' ? 'http://127.0.0.1:3201' : 'http://127.0.0.1:3100'}${path}`,
          {
            port: chrome.port,
            output: ['html', 'json'],
            logLevel: 'error',
            onlyCategories:
              phase === 'release-fixture'
                ? ['seo']
                : ['performance', 'accessibility', 'best-practices', 'seo'],
          },
          mode === 'desktop' ? desktop : undefined,
        );
        if (!result || result.lhr.runtimeError)
          throw Error(JSON.stringify(result?.lhr.runtimeError));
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
}
