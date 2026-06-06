const { test: setup } = require('@playwright/test');
const users = require('../../data/users.json');
const fs = require('fs');
const path = require('path');

const authDir = path.join(__dirname, '../../playwright/.auth');
const authFile = path.join(authDir, 'user.json');

setup('authenticate as standard user', async ({ page }) => {
  fs.mkdirSync(authDir, { recursive: true });

  await page.goto('/');
  await page.locator('#user-name').fill(users.valid.username);
  await page.locator('#password').fill(users.valid.password);
  await page.locator('#login-button').click();
  await page.waitForURL('**/inventory.html');

  await page.context().storageState({ path: authFile });
});
