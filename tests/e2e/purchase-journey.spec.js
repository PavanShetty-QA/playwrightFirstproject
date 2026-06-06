const { test, expect } = require('../../fixtures/test.fixtures');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkout.json');
const { MESSAGES, TAGS } = require('../../utils/constants');
const { logger } = require('../../utils/logger');

test.describe('End-to-End Purchase Journey', { tag: [TAGS.E2E, TAGS.SMOKE] }, () => {
  test('should complete full purchase flow from login to order confirmation', async ({
    loginFlow,
    inventoryPage,
    productDetailPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    header,
  }) => {
    logger.step('Login as standard user');
    await loginFlow.loginAsStandardUser();

    logger.step('View product details and add to cart');
    await inventoryPage.openProductDetails(products.backpack.name);
    await productDetailPage.isDisplayed();
    await productDetailPage.addToCart();
    await productDetailPage.backToProducts();

    logger.step('Add second product from inventory');
    await inventoryPage.addProductToCart(products.bikeLight.name);
    await expect(header.shoppingCartBadge).toHaveText('2');

    logger.step('Navigate to cart and verify items');
    await inventoryPage.goToCart();
    await expect(cartPage.cartItems).toHaveCount(2);

    logger.step('Proceed through checkout');
    await cartPage.proceedToCheckout();
    await checkoutInfoPage.submitCustomerInfo(checkoutData.validCustomer);
    await checkoutOverviewPage.isDisplayed();
    await expect(checkoutOverviewPage.cartItems).toHaveCount(2);

    logger.step('Finish order and verify confirmation');
    await checkoutOverviewPage.finishCheckout();
    await checkoutCompletePage.isDisplayed();
    await expect(checkoutCompletePage.completeHeader).toHaveText(MESSAGES.CHECKOUT_COMPLETE);

    logger.step('Return to products page');
    await checkoutCompletePage.backToProducts();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  test('should complete purchase using checkout flow helper', { tag: TAGS.REGRESSION }, async ({
    loginFlow,
    checkoutFlow,
    checkoutCompletePage,
  }) => {
    await loginFlow.loginAsStandardUser();
    await checkoutFlow.completePurchase(products.onesie.name);
    await expect(checkoutCompletePage.completeHeader).toHaveText(MESSAGES.CHECKOUT_COMPLETE);
  });
});
