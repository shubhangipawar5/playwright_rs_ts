import { Locator, Page } from '@playwright/test';

class loginpagePractise {

    page: Page
    username: Locator
    password: Locator
    signbtn: Locator
    myuser: string
    

    constructor(page: Page) {
        this.page = page
        this.username = this.page.locator('#username.form-control')
        this.password = this.page.getByRole('textbox', { name: 'password' })
        this.signbtn = this.page.getByRole('button', { name: 'Sign In' })
        this.myuser = '#username.form-control'       // storing selector as a string to use in test file as locator string directly
    };

    async navigate() {
        await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    }

    async login(user: string, pass: string){
          await this.username.fill(user)
          await this.password.fill(pass)
          await this.signbtn.click()

    }
}

export default loginpagePractise;

/*
constructor(private page: Page) {}

    async goto(): Promise<void> {
        await this.page.goto(
            "https://rahulshettyacademy.com/loginpagePractise/"
        );
        private page: Page automatically declares a private class property and assigns the constructor argument to it. You don't need to write this.page = page separately.
       
      - Why do we pass page to the constructor?

Because we want to make the Playwright page instance available throughout the Page Object class. This allows us to use this.page inside different methods.

-Why do we use new?

new creates an object from a class and invokes its constructor.
       
       
        */

