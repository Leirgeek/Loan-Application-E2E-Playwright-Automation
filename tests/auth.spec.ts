import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication - Phone & OTP', () => {
  test('User can authenticate using valid phone number and OTP', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('+728322059', '0000');

    // Assertion: user should proceed to the next step
    await expect(
      page.getByText(/personal details/i)
    ).toBeVisible();
  });
});
