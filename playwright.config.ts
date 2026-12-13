import { defineConfig, devices } from '@playwright/test';

const development = process.env.PW_SERVER_MODE === 'dev';
const port = development ? 3000 : 3100;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests/e2e',
  testMatch: development
    ? 'development.spec.ts'
    : [
        'foundation.spec.ts',
        'opening.spec.ts',
        'sculpture.spec.ts',
        'homepage.spec.ts',
        'motion.spec.ts',
        'site.spec.ts',
        'journey.spec.ts',
        'autonomous.spec.ts',
        'refinement.spec.ts',
        'production.spec.ts',
        'bilingual.spec.ts',
      ],
  fullyParallel: true,
  outputDir: development ? 'test-results/development' : 'test-results/production',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  reporter: [
    ['list'],
    [
      'html',
      {
        open: 'never',
        outputFolder: development
          ? 'playwright-report/development'
          : 'playwright-report/production',
      },
    ],
  ],
  use: {
    baseURL,
    // Linux headless Firefox cannot create WebGL2 on the hosted runner.
    // CI uses a real Xvfb display and Mesa software rendering for lifecycle checks.
    headless: !(process.env.CI && process.platform === 'linux'),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: development
      ? './scripts/npm.sh run dev'
      : './scripts/npm.sh exec -- next start --hostname 127.0.0.1 --port 3100',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
    env: { SITE_ENV: 'test', APP_ORIGIN: baseURL, NEXT_TELEMETRY_DISABLED: '1' },
  },
});
