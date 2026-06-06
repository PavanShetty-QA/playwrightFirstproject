const { test, expect } = require('../../fixtures/test.fixtures');
const products = require('../../data/products.json');
const checkoutData = require('../../data/checkout.json');
const { MESSAGES } = require('../../utils/constants');

test.describe('Checkout Flow', () => {
  test.beforeEach(async ({ authenticatedInventory: _auth, inventoryPage, cartPage, checkoutInfoPage }) => {
    await inventoryPage.addProductToCart(products.backpack.name);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutInfoPage.isDisplayed();
  });

  test('should complete checkout with valid customer info', async ({
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    const { firstName, lastName, postalCode } = checkoutData.validCustomer;

    await checkoutInfoPage.submitCustomerInfo({ firstName, lastName, postalCode });
    await checkoutOverviewPage.isDisplayed();
    await expect(checkoutOverviewPage.cartItems).toHaveCount(1);
    await checkoutOverviewPage.finishCheckout();
    await checkoutCompletePage.isDisplayed();
    await expect(checkoutCompletePage.completeHeader).toHaveText(MESSAGES.CHECKOUT_COMPLETE);
  });

  test('should show error when required fields are missing', async ({ checkoutInfoPage }) => {
    await checkoutInfoPage.submitCustomerInfo(checkoutData.missingFirstName);
    await expect(checkoutInfoPage.errorMessage).toBeVisible();
    await expect(checkoutInfoPage.errorMessage).toContainText(MESSAGES.REQUIRED_FIELD_ERROR);
  });

  test('should cancel checkout and return to cart', async ({
    checkoutInfoPage,
    cartPage,
  }) => {
    await checkoutInfoPage.cancelCheckout();
    await expect(cartPage.pageTitle).toHaveText('Your Cart');
  });

  test('should display order summary on overview page', async ({
    checkoutInfoPage,
    checkoutOverviewPage,
  }) => {
    await checkoutInfoPage.submitCustomerInfo(checkoutData.validCustomer);
    await checkoutOverviewPage.isDisplayed();

    await expect(checkoutOverviewPage.itemTotal).toBeVisible();
    await expect(checkoutOverviewPage.tax).toBeVisible();
    await expect(checkoutOverviewPage.total).toBeVisible();
  });
});
