import { test } from '@playwright/test';

test('switch to new tab', async ({ page, context }) => {

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('a[target="_blank"]')
  ]);

  await newPage.waitForLoadState();
  await newPage.bringToFront();

  console.log(await newPage.title());
});


test("dropdown",async ({page})=>{

    await page.goto("www.google.com");

    page.selectOption('#country','india')
    

})