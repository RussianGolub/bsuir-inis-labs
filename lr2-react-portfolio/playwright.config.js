import { defineConfig } from '@playwright/test';

const origin = 'http://localhost:3109';

export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: origin,
    channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node node_modules/next/dist/bin/next dev -p 3109',
    url: origin,
    timeout: 90000,
  },
});
