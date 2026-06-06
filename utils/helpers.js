/**
 * Extract numeric price from Sauce Demo price strings (e.g. "$29.99" -> 29.99).
 */
function parsePrice(priceText) {
  return parseFloat(priceText.replace('$', ''));
}

/**
 * Wait for URL to contain the expected path segment.
 */
async function waitForUrl(page, pathSegment) {
  await page.waitForURL(`**${pathSegment}`);
}

module.exports = {
  parsePrice,
  waitForUrl,
};
