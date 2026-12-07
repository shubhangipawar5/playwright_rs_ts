import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Seed used by the Playwright test agents. Logs in and leaves the browser on the dashboard.
// Credentials come from .env.local (gitignored) - never hardcode them here.
dotenv.config({ path: path.resolve(__dirname, '../.env.local'), quiet: true });

const APP_URL = 'https://rahulshettyacademy.com/client/';

test.describe('Seed', () => {
  test('seed', async ({ page }) => {
    const email = process.env.RS_ECOM_EMAIL;
    const password = process.env.RS_ECOM_PASSWORD;
    if (!email || !password) {
      throw new Error('RS_ECOM_EMAIL and RS_ECOM_PASSWORD must be set in .env.local');
    }

    await page.goto(APP_URL);
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();

    await expect(page).toHaveURL(/#\/dashboard\/dash/);
    await expect(page.locator('.card-body').first()).toBeVisible();
  });
});
