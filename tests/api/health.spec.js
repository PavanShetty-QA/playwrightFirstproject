const { test, expect } = require('../../fixtures/test.fixtures');
const { TAGS } = require('../../utils/constants');

test.describe('API Health Checks', { tag: TAGS.SMOKE }, () => {
  test('should return 200 for application homepage', async ({ apiClient }) => {
    const response = await apiClient.get('/');
    expect(response.status()).toBe(200);
  });

  test('should return HTML content type', async ({ apiClient }) => {
    const response = await apiClient.get('/');
    const contentType = response.headers()['content-type'];
    expect(contentType).toContain('text/html');
  });
});
