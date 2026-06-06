const base = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { InventoryPage } = require('../pages/inventory.page');
const { ProductDetailPage } = require('../pages/product-detail.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutInfoPage } = require('../pages/checkout-info.page');
const { CheckoutOverviewPage } = require('../pages/checkout-overview.page');
const { CheckoutCompletePage } = require('../pages/checkout-complete.page');
const { HeaderComponent } = require('../components/header.component');
const { FooterComponent } = require('../components/footer.component');
const { LoginFlow } = require('../flows/login.flow');
const { CheckoutFlow } = require('../flows/checkout.flow');
const { ApiClient } = require('../utils/api-client');

const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },

  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInfoPage: async ({ page }, use) => {
    await use(new CheckoutInfoPage(page));
  },

  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },

  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },

  header: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },

  footer: async ({ page }, use) => {
    await use(new FooterComponent(page));
  },

  loginFlow: async ({ loginPage, inventoryPage }, use) => {
    await use(new LoginFlow(loginPage, inventoryPage));
  },

  checkoutFlow: async (
    { inventoryPage, cartPage, checkoutInfoPage, checkoutOverviewPage, checkoutCompletePage },
    use
  ) => {
    await use(
      new CheckoutFlow(
        inventoryPage,
        cartPage,
        checkoutInfoPage,
        checkoutOverviewPage,
        checkoutCompletePage
      )
    );
  },

  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },

  authenticatedInventory: async ({ inventoryPage }, use) => {
    await inventoryPage.open();
    await inventoryPage.isDisplayed();
    await use(inventoryPage);
  },
});

module.exports = { test, expect: base.expect };
