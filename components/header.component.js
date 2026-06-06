class HeaderComponent {
  constructor(page) {
    this.page = page;

    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.burgerMenu = page.locator('.bm-menu');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
  }

  async openMenu() {
    await this.burgerMenuButton.click();
    await this.burgerMenu.waitFor({ state: 'visible' });
  }

  async closeMenu() {
    await this.page.locator('.bm-overlay').click({ force: true });
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetAppStateLink.click();
  }

  async goToAllItems() {
    await this.openMenu();
    await this.allItemsLink.click();
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }

  async getCartItemCount() {
    const isVisible = await this.shoppingCartBadge.isVisible();
    if (!isVisible) return 0;
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text, 10);
  }
}

module.exports = { HeaderComponent };
