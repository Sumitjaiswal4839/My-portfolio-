import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright E2E configuration for cybersec-portfolio.
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  // Only match files inside e2e/ — avoids picking up Angular Karma *.spec.ts files under src/
  testDir: 'e2e',
  testMatch: '**/*.spec.ts',

  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if test.only is accidentally committed */
  forbidOnly: !!process.env.CI,
  /* Retry twice on CI, never locally */
  retries: process.env.CI ? 2 : 0,
  /* Single worker on CI for stability; auto-detect locally */
  workers: process.env.CI ? 1 : undefined,

  /* Reporters: HTML always; also output a summary line in CI */
  reporter: process.env.CI
    ? [['html', { open: 'never' }], ['github'], ['dot']]
    : [['html', { open: 'on-failure' }], ['list']],

  /* Shared settings for all projects */
  use: {
    baseURL: 'http://localhost:4200',

    /* Capture trace on first retry; screenshot + video on failure */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',

    /* Reasonable navigation timeout */
    navigationTimeout: 15_000,
    actionTimeout: 10_000,
  },

  /* Browser projects — desktop + mobile coverage */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 14'] },
    },
  ],

  /* Auto-start the Angular dev server before running tests */
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:4200',
    /* Reuse an already-running server locally; always start fresh on CI */
    reuseExistingServer: !process.env.CI,
    /* 150 s — Angular 17 esbuild is fast but CI runners can be slow */
    timeout: 150_000,
  },
});
