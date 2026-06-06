const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.inventoryItemNames = page.locator('.inventory_item_name');
    this.inventoryItemPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
  }

  async open() {
    await this.goto(ROUTES.INVENTORY);
  }

  async isDisplayed() {
    await this.page.waitForURL(`**${ROUTES.INVENTORY}`);
    return this.pageTitle.isVisible();
  }

  async getPageTitle() {
    return this.pageTitle.textContent();
  }

  async getProductCount() {
    return this.inventoryItems.count();
  }

  async getProductNames() {
    return this.inventoryItemNames.allTextContents();
  }

  async getProductPrices() {
    return this.inventoryItemPrices.allTextContents();
  }

  async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    await product.locator('button').click();
  }

  async addProductToCartByTestId(dataTestId) {
    await this.page.locator(`[data-test="${dataTestId}"]`).click();
  }

  async removeProductFromCart(productName) {
    const product = this.page.locator('.inventory_item', { hasText: productName });
    await product.locator('button').click();
  }

  async sortProducts(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async getCartItemCount() {
    const isVisible = await this.shoppingCartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text, 10);
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }

  async openProductDetails(productName) {
    await this.page.locator('.inventory_item_name', { hasText: productName }).click();
  }
}

module.exports = { InventoryPage };
