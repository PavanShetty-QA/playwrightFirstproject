const { BasePage } = require('./base.page');
const { ROUTES } = require('../utils/constants');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
    this.loginContainer = page.locator('.login_container');
    this.credentialsContainer = page.locator('#login_credentials');
  }

  async open() {
    await this.goto(ROUTES.ROOT);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async isErrorVisible() {
    return this.errorMessage.isVisible();
  }

  async isDisplayed() {
    return this.loginContainer.isVisible();
  }
}

module.exports = { LoginPage };
