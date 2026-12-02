
import { test, expect, type APIResponse } from '@playwright/test';








test.skip('save session, you have multiple test cases so login through ui and keep loggedin once , session saved for other tets cases to skip logi nec=xt time', async ({ page }) => {
    // login once and reuses cookies for other test cases and bypasses ui login for other tests
    //login once and reuse session/cookies

})




//session storage

/*RS
/Login UI  -> .json
 
//test browser-> .json , cart-,order, orderdetails,orderhistory
const { test, expect } = require('@playwright/test');
let webContext;
 */

let webContext;
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({ path: 'state.json' });         //session state store in this file
    webContext = await browser.newContext({ storageState: 'state.json' });       //injecting these session storage in browser
 
 
 
 
})
 
test('@Client App login', async () => {
    
    const email = "rahulshettyw@gmail.com";
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === productName) {
            //add to cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
 
 
});
 

