const checkoutData = require('../data/checkout.json');

class CheckoutFlow {
  constructor(
    inventoryPage,
    cartPage,
    checkoutInfoPage,
    checkoutOverviewPage,
    checkoutCompletePage
  ) {
    this.inventoryPage = inventoryPage;
    this.cartPage = cartPage;
    this.checkoutInfoPage = checkoutInfoPage;
    this.checkoutOverviewPage = checkoutOverviewPage;
    this.checkoutCompletePage = checkoutCompletePage;
  }

  async addProductAndGoToCart(productName) {
    await this.inventoryPage.addProductToCart(productName);
    await this.inventoryPage.goToCart();
    await this.cartPage.isDisplayed();
  }

  async completePurchase(productName, customerInfo = checkoutData.validCustomer) {
    await this.addProductAndGoToCart(productName);
    await this.cartPage.proceedToCheckout();
    await this.checkoutInfoPage.isDisplayed();
    await this.checkoutInfoPage.submitCustomerInfo(customerInfo);
    await this.checkoutOverviewPage.isDisplayed();
    await this.checkoutOverviewPage.finishCheckout();
    await this.checkoutCompletePage.isDisplayed();
  }
}

module.exports = { CheckoutFlow };
