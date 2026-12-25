import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:8090',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://127.0.0.1:8090/index.html',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
  projects: process.env.PLAYWRIGHT_BROWSER_PATH
    ? [
        {
          name: 'chromium',
          use: {
            browserName: 'chromium',
            launchOptions: { executablePath: process.env.PLAYWRIGHT_BROWSER_PATH },
          },
        },
      ]
    : [{ name: 'chromium', use: { browserName: 'chromium' } }],
});
