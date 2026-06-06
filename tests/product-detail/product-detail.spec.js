const { test, expect } = require('../../fixtures/test.fixtures');
const products = require('../../data/products.json');
const { TAGS } = require('../../utils/constants');

test.describe('Product Detail Page', { tag: TAGS.REGRESSION }, () => {
  test.beforeEach(async ({ authenticatedInventory: _auth, inventoryPage, productDetailPage }) => {
    await inventoryPage.openProductDetails(products.backpack.name);
    await productDetailPage.isDisplayed();
  });

  test('should display product details', { tag: TAGS.SMOKE }, async ({ productDetailPage }) => {
    await expect(productDetailPage.productName).toHaveText(products.backpack.name);
    await expect(productDetailPage.productDescription).toBeVisible();
    await expect(productDetailPage.productPrice).toContainText('$29.99');
    await expect(productDetailPage.productImage).toBeVisible();
  });

  test('should add product to cart from detail page', async ({
    productDetailPage,
    inventoryPage,
  }) => {
    await productDetailPage.addToCart();
    await productDetailPage.backToProducts();
    await expect(inventoryPage.shoppingCartBadge).toHaveText('1');
  });

  test('should remove product from cart on detail page', async ({ productDetailPage }) => {
    await productDetailPage.addToCart();
    await expect(productDetailPage.removeButton).toBeVisible();
    await productDetailPage.removeFromCart();
    await expect(productDetailPage.addToCartButton).toBeVisible();
  });

  test('should navigate back to products list', async ({ productDetailPage, inventoryPage }) => {
    await productDetailPage.backToProducts();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });
});
