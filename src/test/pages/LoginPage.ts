import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  // Locators
  readonly popupClose: Locator;
  readonly signInLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly studentLink: Locator;
  readonly dashboardName: Locator;

  constructor(page: Page) {
    this.page = page;

    // ✅ Replace these selectors with your actual app selectors
    this.popupClose = page.getByRole('button', { name: 'Close' });
    this.signInLink = page.getByRole('link', { name: 'Sign in' });
    this.usernameInput = page.locator('#siusername');     // or getByLabel('Username')
    this.passwordInput = page.locator('#sipassword');     // or getByLabel('Password')
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
    this.studentLink = page.locator('.icon-container').first();
    this.dashboardName = page.getByRole('heading', { name: 'Hi Nityesh Reddy, Good' }).locator('b');
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

async closePopupIfPresent(): Promise<void> {
  try {
    await this.popupClose.first().waitFor({
      state: 'visible',
      timeout: 3000
    });
    await this.popupClose.first().click();
  } catch {
    // popup did not appear — safe to ignore
  }
}

  async clickSignIn() {
    await this.closePopupIfPresent();
    await this.signInLink.click();
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  async clickStudentLink(){
    await this.studentLink.click();
  }

 async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.submit();
  }

  async getDashboardNameText(): Promise<string> {
    await this.dashboardName.waitFor({ state: 'visible' });
    return (await this.dashboardName.textContent())?.trim() ?? '';
  }
}
