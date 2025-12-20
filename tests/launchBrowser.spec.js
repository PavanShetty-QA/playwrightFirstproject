const { chromium } = require('playwright');

(async () => {
  const browser =await chromium.launch({headless:false});

  const context = await browser.newContext();

 const page = await context.newPage();

 const page2=await context.newPage();

 page.bringToFront();
 page.waitForTimeout(1000)

 

})();
