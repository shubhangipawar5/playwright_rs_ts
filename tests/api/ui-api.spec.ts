// import { test, expect, type APIResponse, request, APIRequestContext } from '@playwright/test';



// test.describe('ui-api mix', async () => {
//     const loginpayload = { "userEmail": "shubhangi5693@gmail.com", "userPassword": "Shubh@0507" };
//     let apiUrl = 'https://rahulshettyacademy.com/api/ecom/auth/login';
//     let appToken;
//     test.beforeAll(async ({ request }) => {


//         const response: APIResponse = await request.post(apiUrl, {
//             data: loginpayload
//         });

//         const responseData = await response.json();
//         appToken = responseData.token;
//         console.log(appToken)
//         // console.log(responseData.body)


//     });

//     test('ui-api test', async ({ page }) => {
//         // insert appToken here to bypass a login

//         await page.addInitScript((token) => {
//             window.localStorage.setItem('token', token);
//         }, appToken);  //anonymus function

//         await page.goto('https://rahulshettyacademy.com/client/');
//     });



// });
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

    test('ui-api test', async ({ page }) => {        //execute with test runner
        await page.addInitScript((token) => {
            window.localStorage.setItem('token', token);
        }, appToken);

        await page.goto('https://rahulshettyacademy.com/client/');
    });
});