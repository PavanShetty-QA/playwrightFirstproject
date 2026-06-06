const { test, expect } = require('../../fixtures/test.fixtures');
const { TAGS } = require('../../utils/constants');

test.describe('Footer Component', { tag: TAGS.REGRESSION }, () => {
  test.beforeEach(async ({ authenticatedInventory: _auth }) => {
    // Uses saved auth state from auth.setup.js
  });

  test('should display footer on inventory page', async ({ footer }) => {
    await expect(footer.footer).toBeVisible();
  });

  test('should have correct social media links', async ({ footer }) => {
    await expect(footer.twitterLink).toHaveAttribute('href', 'https://twitter.com/saucelabs');
    await expect(footer.facebookLink).toHaveAttribute('href', 'https://www.facebook.com/saucelabs');
    await expect(footer.linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/company/sauce-labs/'
    );
  });
});
