import {test, expect} from '@playwright/test';
import loginpagePractise from '../../pageobjects/loginpagePractise';


//RS srategy 
test('utilise loginpo to signin', async({page})=>{
    const loginpage = new loginpagePractise(page);
     await loginpage.navigate();
     await loginpage.login('rahulshettyacademy', 'Learning@830$3mK2');
    // await loginpage.username.fill('user')     //only using the get username locator directly 
    //await page.locator(loginpage.myuser).fill('only accessing locator string')
    
})