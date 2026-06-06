const { test, expect } = require('../../fixtures/test.fixtures');
const products = require('../../data/products.json');
const { SORT_OPTIONS } = require('../../utils/constants');
const { parsePrice } = require('../../utils/helpers');

test.describe('Inventory Page', () => {
  test.beforeEach(async ({ authenticatedInventory: _auth }) => {
    // Uses saved auth state from auth.setup.js
  });

  test('should display all products', async ({ inventoryPage }) => {
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('should add product to cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });

  test('should remove product from cart', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.removeProductFromCart(products.backpack.name);
    await expect(inventoryPage.shoppingCartBadge).toBeHidden();
  });

  test('should sort products by price low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
    const prices = await inventoryPage.getProductPrices();
    const numericPrices = prices.map(parsePrice);

    for (let i = 1; i < numericPrices.length; i++) {
      expect(numericPrices[i]).toBeGreaterThanOrEqual(numericPrices[i - 1]);
    }
  });

  test('should sort products by name A to Z', async ({ inventoryPage }) => {
    await inventoryPage.sortProducts(SORT_OPTIONS.NAME_A_TO_Z);
    const names = await inventoryPage.getProductNames();
    const sortedNames = [...names].sort();

    expect(names).toEqual(sortedNames);
  });

  test('should navigate to cart page', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(products.bikeLight.name);
    await inventoryPage.goToCart();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });
});
