const { test, expect } = require('../../fixtures/test.fixtures');
const products = require('../../data/products.json');

test.describe('Cart Page', () => {
  test.beforeEach(async ({ authenticatedInventory: _auth, inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.addProductToCart(products.bikeLight.name);
    await inventoryPage.goToCart();
    await cartPage.isDisplayed();
  });

  test('should display added items in cart', async ({ cartPage }) => {
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartItemNames).toContainText([
      products.backpack.name,
      products.bikeLight.name,
    ]);
  });

  test('should remove item from cart', async ({ cartPage }) => {
    await cartPage.removeItem(products.backpack.name);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItemNames).toContainText(products.bikeLight.name);
  });

  test('should continue shopping', async ({ cartPage, inventoryPage }) => {
    await cartPage.continueShopping();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('should proceed to checkout', async ({ cartPage, checkoutInfoPage }) => {
    await cartPage.proceedToCheckout();
    await expect(checkoutInfoPage.pageTitle).toHaveText('Checkout: Your Information');
  });
});
