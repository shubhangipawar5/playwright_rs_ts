
import { test, expect, type APIResponse } from '@playwright/test';

test.describe('ui-api mix', () => {
    const loginpayload = {
        userEmail: 'shubhangi5693@gmail.com',
        userPassword: 'Shubh@0507',
    };

    const apiUrl = 'https://rahulshettyacademy.com/api/ecom/auth/login';
    let appToken: string;

    test.beforeAll(async ({ request }) => {
        const response: APIResponse = await request.post(apiUrl, {
            data: loginpayload,
            headers: {
                'Content-Type': 'application/json',
            },
        });

        expect(response.ok()).toBeTruthy();

        const responseData = await response.json();
        appToken = responseData.token;

        expect(appToken).toBeTruthy();
    });

    test('ui-api test bypass ui login', async ({ page }) => {        //execute with test runner
        await page.addInitScript((token) => {
            window.localStorage.setItem('token', token);
        }, appToken);

        await page.goto('https://rahulshettyacademy.com/client/');
    });

    test('intercepting network response', async ({ page }) => {
        await page.addInitScript((token) => {
            window.localStorage.setItem('token', token);
        }, appToken);
        //before the page navigation we have to listen network request with intercept
        const productsResponsePromise = page.waitForResponse((response) =>
            response.url().includes('/api/ecom/product/get-all-products') &&
            response.request().method() === 'POST'
        );

        // Trigger the action that loads products, or navigate to the page that loads them.
        await page.goto('https://rahulshettyacademy.com/client/');

        const productsResponse = await productsResponsePromise;
        expect(productsResponse.ok()).toBeTruthy();

        const products = await productsResponse.json();
        console.log(products);


    })



});

// In Playwright, page.route() intercepts matching network requests before they reach the server. It lets you:

// Continue the real request
// Modify headers or the request body
// Fulfill the request with a mock response
// Abort the request
// The route function receives a Route object.













/*. RS code
const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail:"anshikaw@gmail.com",userPassword:"Learning@830$3mK3"};
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;
//Fixtures & Pageobject
test.beforeAll( async()=>
{
    //Login API
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
        data:loginPayLoad
    })//200,201,
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);
 
    //Create Order API
    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
    {
        data : orderPayLoad,
        headers:{
                    'Authorization' :token,
                    'Content-Type'  : 'application/json'
                },
    })
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});
 
 
//create order is success
test('@API Place the order', async ({page})=>
{
    page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, token );
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
 
 
    for(let i =0; i<await rows.count(); ++i)
    {
        const rowOrderId =await rows.nth(i).locator("th").textContent();
        if (orderId.includes(rowOrderId))
        {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderIdDetails =await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order
 
*/


