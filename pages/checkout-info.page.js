const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class CheckoutInfoPage extends BasePage {
  constructor(page) {
    super(page);

    this.pageTitle = page.locator('.title');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async isDisplayed() {
    await this.page.waitForURL(`**${ROUTES.CHECKOUT_STEP_ONE}`);
    return this.pageTitle.isVisible();
  }

  async fillCustomerInfo({ firstName, lastName, postalCode }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async submitCustomerInfo({ firstName, lastName, postalCode }) {
    await this.fillCustomerInfo({ firstName, lastName, postalCode });
    await this.continueButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }
}

module.exports = { CheckoutInfoPage };
