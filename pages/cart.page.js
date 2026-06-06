const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('[data-test^="remove"]');
  }

  async isDisplayed() {
    await this.page.waitForURL(`**${ROUTES.CART}`);
    return this.pageTitle.isVisible();
  }

  async getPageTitle() {
    return this.pageTitle.textContent();
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async getCartItemNames() {
    return this.cartItemNames.allTextContents();
  }

  async getCartItemPrices() {
    return this.cartItemPrices.allTextContents();
  }

  async removeItem(productName) {
    const item = this.page.locator('.cart_item', { hasText: productName });
    await item.locator('button').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

module.exports = { CartPage };
