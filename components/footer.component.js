class FooterComponent {
  constructor(page) {
    this.page = page;

    this.footer = page.locator('.footer');
    this.twitterLink = page.locator('.social_twitter a');
    this.facebookLink = page.locator('.social_facebook a');
    this.linkedinLink = page.locator('.social_linkedin a');
  }

  async isDisplayed() {
    return this.footer.isVisible();
  }

  async getTwitterHref() {
    return this.twitterLink.getAttribute('href');
  }

  async getFacebookHref() {
    return this.facebookLink.getAttribute('href');
  }

  async getLinkedInHref() {
    return this.linkedinLink.getAttribute('href');
  }
}

module.exports = { FooterComponent };
