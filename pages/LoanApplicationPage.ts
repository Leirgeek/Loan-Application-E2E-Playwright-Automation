import { Locator, Page, expect } from '@playwright/test';

export interface PersonalDetails {
  fullName: string;
  nationalId: string;
  email?: string;
  dateOfBirth: string;
}

export interface LoanDetails {
  amount: number;
  term: string; // keep as string to match selectOption
  purpose: string;
}

export class LoanApplicationPage {
  readonly page: Page;

  // ─── Personal Details ─────────────────────────────
  readonly personalDetailsHeading: Locator;
  readonly fullNameInput: Locator;
  readonly nationalIdInput: Locator;
  readonly emailInput: Locator;
  readonly dobInput: Locator;
  readonly nextButton: Locator;

  // ─── Loan Details ───
  readonly loanDetailsHeading: Locator;
  readonly loanAmountInput: Locator;
  readonly loanTermSelect: Locator;
  readonly purposeInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Personal Details
    this.personalDetailsHeading = page.getByRole('heading', {
      name: /personal details/i,
    });

    this.fullNameInput = page.getByRole('textbox', { name: /full name/i });
    this.nationalIdInput = page.getByRole('textbox', { name: /national id/i });
    this.emailInput = page.getByRole('textbox', { name: /email address/i });
    this.dobInput = page.getByRole('textbox', { name: /date of birth/i });
    this.nextButton = page.getByRole('button', { name: /next/i });

    // Loan Details
    this.loanDetailsHeading = page.getByRole('heading', {
      name: /loan details/i,
    });

    this.loanAmountInput = page.getByRole('spinbutton', {
      name: /loan amount/i,
    });

    this.loanTermSelect = page.getByLabel(/loan term/i);

    this.purposeInput = page.getByRole('textbox', {
      name: /purpose/i,
    });

    this.submitButton = page.getByRole('button', {
      name: /submit application/i,
    });
  }

  // ─── Personal Details Actions ─────────────────────
  async submitPersonalDetails(details: PersonalDetails) {
    await expect(this.personalDetailsHeading).toBeVisible();

    await this.fullNameInput.fill(details.fullName);
    await this.nationalIdInput.fill(details.nationalId);

    if (details.email) {
      await this.emailInput.fill(details.email);
    }

    await this.dobInput.fill(details.dateOfBirth);
    await this.nextButton.click();
  }

  // ─── Loan Details Actions ─────────────────────────
  async waitForLoanDetailsStep() {
    await expect(this.loanDetailsHeading).toBeVisible();
  }

  async fillLoanDetails(details: LoanDetails) {
    await this.loanAmountInput.fill(details.amount.toString());
    await this.loanTermSelect.selectOption(details.term);
    await this.purposeInput.fill(details.purpose);
  }

  async submitLoanApplication(details: LoanDetails) {
    await this.waitForLoanDetailsStep();
    await this.fillLoanDetails(details);
    await this.submitButton.click();
  }
}
