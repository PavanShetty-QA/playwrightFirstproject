const users = require('../data/users.json');

class LoginFlow {
  constructor(loginPage, inventoryPage) {
    this.loginPage = loginPage;
    this.inventoryPage = inventoryPage;
  }

  async loginAsStandardUser() {
    await this.loginPage.open();
    await this.loginPage.login(users.valid.username, users.valid.password);
    await this.inventoryPage.isDisplayed();
  }

  async loginAs(userType) {
    const user = users[userType];
    if (!user) throw new Error(`Unknown user type: ${userType}`);

    await this.loginPage.open();
    await this.loginPage.login(user.username, user.password);
  }

  async loginWithCredentials(username, password) {
    await this.loginPage.open();
    await this.loginPage.login(username, password);
  }
}

module.exports = { LoginFlow };
