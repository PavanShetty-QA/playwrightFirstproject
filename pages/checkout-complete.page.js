const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class CheckoutCompletePage extends BasePage {
  constructor(page) {
    super(page);

    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('.pony_express');
  }

  async isDisplayed() {
    await this.page.waitForURL(`**${ROUTES.CHECKOUT_COMPLETE}`);
    return this.completeHeader.isVisible();
  }

  async getHeaderText() {
    return this.completeHeader.textContent();
  }

  async getCompleteMessage() {
    return this.completeText.textContent();
  }

  async backToProducts() {
    await this.backHomeButton.click();
  }
}

module.exports = { CheckoutCompletePage };
