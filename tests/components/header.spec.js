const { test, expect } = require('../../fixtures/test.fixtures');

test.describe('Header Component', () => {
  test.beforeEach(async ({ authenticatedInventory: _auth }) => {
    // Uses saved auth state from auth.setup.js
  });

  test('should logout successfully', async ({ header, loginPage }) => {
    await header.logout();
    await expect(loginPage.loginContainer).toBeVisible();
  });

  test('should display cart badge count', async ({ inventoryPage, header }) => {
    await inventoryPage.addProductToCartByTestId('add-to-cart-sauce-labs-backpack');
    await inventoryPage.addProductToCartByTestId('add-to-cart-sauce-labs-bike-light');
    await expect(header.shoppingCartBadge).toHaveText('2');
  });

  test('should navigate to cart from header', async ({ header, cartPage }) => {
    await header.goToCart();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });
});
