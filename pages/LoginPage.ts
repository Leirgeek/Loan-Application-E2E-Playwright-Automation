import { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly startApplicationButton: Locator;
  readonly phoneNumberInput: Locator;
  readonly sendOtpButton: Locator;
  readonly otpInput: Locator;
  readonly verifyButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.startApplicationButton = page.getByRole('button', {
      name: 'Start Application',
    });

    this.phoneNumberInput = page.getByRole('textbox', {
      name: 'Phone Number',
    });

    this.sendOtpButton = page.getByRole('button', {
      name: 'Send OTP',
    });

    this.otpInput = page.getByRole('textbox', {
      name: 'One-Time Password',
    });

    this.verifyButton = page.getByRole('button', {
      name: 'Verify',
    });

    this.errorMessage = page.locator('.error-message'); // adjust selector if needed
  }

  async visit() {
    await this.page.goto('/');
  }

  async startApplication() {
    await this.startApplicationButton.click();
  }

  async enterPhoneNumber(phoneNumber: string) {
    await this.phoneNumberInput.fill(phoneNumber);
  }

  async requestOtp(phoneNumber: string) {
    await this.enterPhoneNumber(phoneNumber);
    await this.sendOtpButton.click();
  }

  async enterOtp(otp: string) {
    await this.otpInput.fill(otp);
  }

  async submitOtp() {
    await this.verifyButton.click();
  }

  async authenticate(phoneNumber: string, otp: string) {
    await this.visit();
    await this.startApplication();
    await this.requestOtp(phoneNumber);
    await this.enterOtp(otp);
    await this.submitOtp();
  }

  async isOtpInputVisible(): Promise<boolean> {
    return await this.otpInput.isVisible();
  }
}
