const { test, expect } = require('../../fixtures/test.fixtures');
const users = require('../../data/users.json');
const { MESSAGES, TAGS } = require('../../utils/constants');

test.describe('Login Page', { tag: TAGS.AUTH }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('should display login page', { tag: TAGS.SMOKE }, async ({ loginPage }) => {
    await expect(loginPage.loginContainer).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should login with valid credentials', { tag: TAGS.SMOKE }, async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.valid.username, users.valid.password);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(MESSAGES.LOGIN_ERROR);
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(MESSAGES.LOCKED_OUT_ERROR);
  });

  test('should not login with empty credentials', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.errorMessage).toBeVisible();
  });
});
