import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Credentials live in .env.local (gitignored) - never hardcode them in the spec.
dotenv.config({ path: path.resolve(__dirname, '../../.env.local'), quiet: true });

const APP_URL = 'https://rahulshettyacademy.com/client/';
const email = process.env.RS_ECOM_EMAIL;
const password = process.env.RS_ECOM_PASSWORD;

test.describe('Rahul Shetty ecom - purchase end-to-end', () => {
  test.beforeAll(() => {
    if (!email || !password) {
      throw new Error('RS_ECOM_EMAIL and RS_ECOM_PASSWORD must be set in .env.local');
    }
  });

  test('login, add a product to cart, checkout and verify the order in order history', async ({ page }) => {
    // 1. Login
    await page.goto(APP_URL);
    await page.locator('#userEmail').fill(email!);
    await page.locator('#userPassword').fill(password!);
    await page.locator('#login').click();
    await expect(page).toHaveURL(/#\/dashboard\/dash/);

    // 2. Pick the first available product from the product list
    const firstCard = page.locator('.card-body').first();
    await expect(firstCard).toBeVisible();
    const productName = (await firstCard.locator('b').textContent())!.trim();
    expect(productName).not.toBe('');

    // 3. Add it to the cart
    await firstCard.getByRole('button', { name: /Add To Cart/i }).click();

    // 4. Cart must contain exactly the product we added
    await page.locator('[routerlink*="cart"]').first().click();
    await expect(page.locator('.cartSection h3', { hasText: productName })).toBeVisible();

    // 5. Checkout -> payment page
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/#\/dashboard\/order/);

    // 6. Select country from the type-ahead
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 100 });
    const countryResults = page.locator('.ta-results');
    await expect(countryResults).toBeVisible();
    // Each option renders a search icon + text with a leading space, so match the exact visible text.
    await countryResults.locator('button').filter({ hasText: /^\s*India\s*$/ }).click();

    // 7. Place the order
    await page.getByText('Place Order', { exact: true }).click();

    // 8. Order confirmation
    await expect(page.getByText('Thankyou for the order.')).toBeVisible();
    const confirmationText = await page.locator('label.ng-star-inserted').first().textContent();
    const orderId = confirmationText?.match(/[a-f0-9]{24}/i)?.[0];
    expect(orderId, 'order id should be shown on the confirmation page').toBeTruthy();

    // 9. The new order must appear in order history
    await page.getByRole('button', { name: /ORDERS/i }).first().click();
    await expect(page.locator('tbody tr', { hasText: orderId! })).toBeVisible();
  });
});
