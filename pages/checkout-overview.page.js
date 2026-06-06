const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class CheckoutOverviewPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async isDisplayed() {
    await this.page.waitForURL(`**${ROUTES.CHECKOUT_STEP_TWO}`);
    return this.pageTitle.isVisible();
  }

  async getItemCount() {
    return this.cartItems.count();
  }

  async getItemTotal() {
    return this.itemTotal.textContent();
  }

  async getTax() {
    return this.tax.textContent();
  }

  async getTotal() {
    return this.total.textContent();
  }

  async finishCheckout() {
    await this.finishButton.click();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }
}

module.exports = { CheckoutOverviewPage };
