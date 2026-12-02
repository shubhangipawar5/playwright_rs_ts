import {test, expect} from '@playwright/test';
import loginpagePractise from '../../pageobjects/loginpagePractise';
import POManager  from '../../pageobjects/poManager';
const testdata = require ('../../testdata/login.json')
// const dataset = JSON.parse(JSON.stringify(require ('../../testdata/login.json')))     // we can read like this also 
//RS srategy 
test('utilise loginpo to signin', async({page})=>{
    const loginpage = new loginpagePractise(page);
     await loginpage.navigate();
     await loginpage.login('rahulshettyacademy', 'Learning@830$3mK2');
    // await loginpage.username.fill('user')     //only using the get username locator directly 
    //await page.locator(loginpage.myuser).fill('only accessing locator string')
    
})


test(' po with pomanager', async({page})=>{
const pomanagerObject = new POManager(page);   //get po manager po which return all pageobject combined
 
const  getloginpage =  pomanagerObject.getLoginPage();       //get login page object access from pomanger
     await getloginpage.navigate();
await getloginpage.login('rahulshettyacademy', 'Learning@830$3mK2');
})



// const data = JSON.parse(testdata);         //to parse the the data which returns js object to read data from file

test('data-driven testing: get data from login.json', async ({ page }) => {
  const poManagerObject = new POManager(page);
  const loginPage = poManagerObject.getLoginPage();
  await loginPage.navigate();
  await loginPage.login(
    testdata.valid.username,
    testdata.valid.password
  );

//   console.log(dataset)  //we can read from data set as well which is json parsed
});