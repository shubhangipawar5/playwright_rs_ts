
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
 

/*
Yes! In Playwright, you can capture the API response using page.route() without calling route.fulfill().

You can use route.continue() to allow the original API request to reach the server and capture its response using route.fetch() or, more commonly, use page.on('response').

There are two approaches:
1. Using page.route() and route.fetch()
test('Capture API response using route', async ({ page }) => {
*/
//     await page.route('**/api/users', async (route) => {

//         const response = await route.fetch();

//         const responseBody = await response.json();

//         console.log('API Response:', responseBody);

//         await route.fulfill({
//             response
//         });
//     });

//     await page.goto('https://example.com');
// });


// What happens here?
// 1. page.route() intercepts the matching API request.
// 2. route.fetch() sends the actual request to the server.
// 3. response.json() reads the API response.
// 4. route.fulfill() sends the fetched response back to the browser.
// Note: Here, fulfill() is used to return the original server response to the browser. We are not mocking or modifying it.
// 2. Using page.on('response') — recommended for monitoring
// If your intention is only to capture and validate the API response, you don't need page.route().
// test('Capture API response', async ({ page }) => {

//     page.on('response', async (response) => {

//         if (response.url().includes('/api/users')) {

//             console.log('Status:', response.status());

//             const responseBody = await response.json();

//             console.log('Response Body:', responseBody);
//         }
//     });

//     await page.goto('https://example.com');
// });


// No route.fulfill() or route.continue() is required.
// Difference between the approaches
// Feature	page.route()	page.on('response')
// Intercept request	Yes	No
// Capture response	Yes, using route.fetch()	Yes
// Mock API	Yes	No
// Modify response	Yes	No
// Allow normal request	route.continue() or route.fetch() + fulfill	Happens automatically

// Senior QA interview question
// Q: Can we capture an API response without mocking it in Playwright?

// Strong answer:

// "Yes. If I only want to monitor or validate an API response, I use page.on('response'). It listens to network responses without modifying the request or response. If I need to intercept the request and inspect the actual server response, I can use page.route() with route.fetch(). I use route.fulfill() only when I need to provide a response back to the browser."

// */