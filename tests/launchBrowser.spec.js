const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false }); // false = opens UI
  const context = await browser.newContext();
  const page = await context.newPage();

 // await page.goto('https://google.com');

 // await browser.close();
})();
