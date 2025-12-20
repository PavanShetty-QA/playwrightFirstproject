// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './myTest',           // Folder where test scripts are stored
  retries: 1,                   // Retry failed tests 1 time
  timeout: 30 * 1000,           // 30 sec timeout per test
  reporter: [['html', { outputFolder: 'playwright-report' }]],

  use: {
    headless: false,            // run with browser UI
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    baseURL: 'https://www.google.com',  // optional base URL
  },

  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] ,
        viewport:{width:1280,height:720},
        screenshot: "on"

      },
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
