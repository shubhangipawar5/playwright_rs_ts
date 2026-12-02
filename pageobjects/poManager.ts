import { Page } from '@playwright/test';
import loginpagePractise from './loginpagePractise';

export class POManager {
  private readonly page: Page;
  readonly loginpageobject: loginpagePractise;

  constructor(page: Page) {
    this.page = page;
    this.loginpageobject = new loginpagePractise(page);
  }

   getLoginPage():loginpagePractise{
    return this.loginpageobject;
   }
}

export default POManager;