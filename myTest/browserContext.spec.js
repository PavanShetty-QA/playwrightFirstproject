import{Page,expect,test,Browser} from '@playwright/test'
import { chromium,firefox,webkit } from '@playwright/test'

test("testcase to check browser context",async ()=>{

    


    const browser = await chromium.launch();

    const admin= await browser.newContext();

    const admin_page=await admin.newPage();

    const user = await browser.newContext();

    const user_page = await user.newPage();

    await admin_page.goto("https://www.google.com/");

    console.log(await admin_page.title());

await admin_page.screenshot({path:'../screenshot/google.png'})

    await user_page.goto("https://www.facebook.com")
   await user_page.waitForTimeout(3000);

     console.log(await user_page.title());

await user_page.screenshot({path:'../screenshot/facebook.png'})

 await user_page.waitForTimeout(3000);





    //await page.goto("https://www.google.com/")

})

