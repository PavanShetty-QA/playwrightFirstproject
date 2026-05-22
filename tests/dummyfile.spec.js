import { test, expect } from '@playwright/test';

// test.skip('Open Google homepage', async ({ page }) => {
//   // Navigate to Google
//   await page.goto('https://www.google.com/');

//  // test.skip(browserName === 'chromium','not supported on chrome')

//   // Assert page title contains "Google"
//   await expect(page).toHaveTitle(/Google/);

//   await page.getByRole("combobox").type("facebook",{delay:150})
//   await page.keyboard.press('Enter')

//   await page.waitForLoadState

  
// });

test("alert handlers", async ({page})=>{

  await page.goto("https://the-internet.herokuapp.com/");

  await page.getByRole('link', { name: 'JavaScript Alerts' }).click();

  page.on('dialog',async (abc)=>{

    expect(abc.type()).toContain("alert");
    console.log(abc.type())

    expect(abc.message()).toContain("I am a JS Alert")

    console.log(abc.message());
    await abc.accept();
  });

   await page.waitForTimeout(2000);

  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
})


