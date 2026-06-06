const { BasePage } = require('./base.page');

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);

    this.productName = page.locator('.inventory_details_name');
    this.productDescription = page.locator('.inventory_details_desc');
    this.productPrice = page.locator('.inventory_details_price');
    this.productImage = page.locator('.inventory_details_img');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.removeButton = page.locator('[data-test="remove"]');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async isDisplayed() {
    await this.page.waitForURL('**/inventory-item.html**');
    return this.productName.isVisible();
  }

  async getProductName() {
    return this.productName.textContent();
  }

  async getProductDescription() {
    return this.productDescription.textContent();
  }

  async getProductPrice() {
    return this.productPrice.textContent();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async removeFromCart() {
    await this.removeButton.click();
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }
}

module.exports = { ProductDetailPage };
