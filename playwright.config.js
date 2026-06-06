require('dotenv').config();

const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
const { baseURL, timeout } = require('./config/environment');

const authFile = path.join(__dirname, 'playwright/.auth/user.json');

const authenticatedTestMatch =
  /tests\/(inventory|cart|checkout|components|product-detail)\/.*\.spec\.js/;
const e2eTestMatch = /tests\/e2e\/.*\.spec\.js/;
const authTestMatch = /tests\/auth\/.*\.spec\.js/;
const apiTestMatch = /tests\/api\/.*\.spec\.js/;

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2,
  globalTeardown: require.resolve('./config/global-teardown'),
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
    [
      'allure-playwright',
      {
        detail: true,
        outputFolder: 'allure-results',
        suiteTitle: false,
      },
    ],
  ],
  timeout,
  expect: {
    timeout: 10000,
  },
  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: authTestMatch,
    },
    {
      name: 'chromium-authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
      dependencies: ['setup'],
      testMatch: authenticatedTestMatch,
    },
    {
      name: 'chromium-e2e',
      use: { ...devices['Desktop Chrome'] },
      testMatch: e2eTestMatch,
    },
    {
      name: 'chromium-api',
      use: { ...devices['Desktop Chrome'] },
      testMatch: apiTestMatch,
    },
    {
      name: 'chromium-mobile',
      use: { ...devices['Pixel 5'] },
      dependencies: ['setup'],
      testMatch: authenticatedTestMatch,
      testIgnore: [/tests\/components\/footer\.spec\.js/],
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testMatch: authTestMatch,
    },
    {
      name: 'firefox-authenticated',
      use: {
        ...devices['Desktop Firefox'],
        storageState: authFile,
      },
      dependencies: ['setup'],
      testMatch: authenticatedTestMatch,
    },
    {
      name: 'firefox-e2e',
      use: { ...devices['Desktop Firefox'] },
      testMatch: e2eTestMatch,
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testMatch: authTestMatch,
    },
    {
      name: 'webkit-authenticated',
      use: {
        ...devices['Desktop Safari'],
        storageState: authFile,
      },
      dependencies: ['setup'],
      testMatch: authenticatedTestMatch,
    },
    {
      name: 'webkit-e2e',
      use: { ...devices['Desktop Safari'] },
      testMatch: e2eTestMatch,
    },
  ],
});
