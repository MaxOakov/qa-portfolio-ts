import { defineConfig, devices } from '@playwright/test';
import { API_BASE_URL, UI_BASE_URL } from './src/data/testData';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 4 : undefined,
  reporter: [['list'], ['allure-playwright', { resultsDir: 'allure-results' }]],
  use: {
    // A screenshot is attached to the Allure report automatically when a UI test fails.
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      // saucedemo uses `data-test` instead of Playwright's default `data-testid`,
      // so getByTestId() is pointed at that attribute.
      use: { ...devices['Desktop Chrome'], baseURL: UI_BASE_URL, testIdAttribute: 'data-test' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      // No browser is launched here: API tests only use the `request` fixture.
      use: { baseURL: API_BASE_URL },
    },
  ],
});
