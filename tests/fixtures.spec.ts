import { test, expect ,customtest} from '../utils/myfixtures';


test('log in rs-web using myfixtures', async({loggedInPage})=>{
      await expect(loggedInPage.getByText('ProtoCommerce Home').first()).toBeVisible();
});

customtest(' test data from fixtures', async({customtestdatafixture})=>{
console.log(customtestdatafixture.username, customtestdatafixture.password)
})