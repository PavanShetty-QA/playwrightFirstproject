import { test, expect } from '@playwright/test';

test('Open Google homepage', async ({ page }) => {
  // Navigate to Google
  await page.goto('https://www.google.com/');

  test.skip(browserName === 'chromium','not supported on chrome')

  // Assert page title contains "Google"
  await expect(page).toHaveTitle(/Google/);

  await page.getByRole("combobox").type("facebook",{delay:150})
  await page.keyboard.press('Enter')

  await page.waitForLoadState

  
});


