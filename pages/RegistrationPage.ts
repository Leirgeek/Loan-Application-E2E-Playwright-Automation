import { Locator, Page, expect } from '@playwright/test';

export interface PersonalDetails {
  fullName: string;
  nationalId: string;
  email?: string;
  dateOfBirth: string;
}

export class RegistrationPage {
  readonly page: Page;

  readonly heading: Locator;
  readonly fullNameInput: Locator;
  readonly nationalIdInput: Locator;
  readonly emailInput: Locator;
  readonly dobInput: Locator;
  readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /personal details/i,
    });

    
    this.fullNameInput = page.getByRole('textbox', {
      name: /full name/i,
    });

    this.nationalIdInput = page.getByRole('textbox', {
      name: /national id/i,
    });

    this.emailInput = page.getByRole('textbox', {
      name: /email address/i,
    });

    this.dobInput = page.getByRole('textbox', {
      name: /date of birth/i,
    });

    this.nextButton = page.getByRole('button', {
      name: /next/i,
    });
  }

  async waitForPageToLoad() {
    await expect(this.heading).toBeVisible();
  }

  async fillPersonalDetails(details: PersonalDetails) {
    await this.fullNameInput.fill(details.fullName);
    await this.nationalIdInput.fill(details.nationalId);

    if (details.email) {
      await this.emailInput.fill(details.email);
    }

    await this.dobInput.fill(details.dateOfBirth);
  }

  async submit() {
    await this.nextButton.click();
  }

  async completePersonalDetails(details: PersonalDetails) {
    await this.waitForPageToLoad();
    await this.fillPersonalDetails(details);
    await this.submit();
  }
}
