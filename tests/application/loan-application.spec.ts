import { expect, test } from '@playwright/test';
import {
    validLoanDetails,
    validPersonalDetails,
} from '../fixtures/testData';
import { LoanApplicationPage } from '../pages/LoanApplicationPage';
import { LoginPage } from '../pages/LoginPage';

test.describe('First-time loan application', () => {
  test('User can submit a first-time loan application', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loanApplicationPage = new LoanApplicationPage(page);

    await loginPage.login('+728322059', '0000');

    await loanApplicationPage.submitPersonalDetails(validPersonalDetails);
    await loanApplicationPage.submitLoanApplication(validLoanDetails);

    // Final assertion: decision or processing feedback
    await expect(page.getByRole('heading', { name: 'Application Decision' })).toBeVisible();
    await expect(page.getByText('APPROVED', { exact: true })).toBeVisible();
  });
});
