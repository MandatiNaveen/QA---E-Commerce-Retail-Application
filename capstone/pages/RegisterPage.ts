import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class RegisterPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ──
  get joinUsLink()     { return this.page.getByText('Join us'); }
  get firstNameInput() { return this.page.getByLabel('First name'); }
  get lastNameInput()  { return this.page.getByLabel('Last name'); }
  get emailInput()     { return this.page.getByLabel('Email'); }
  get passwordInput()  { return this.page.getByLabel('Password'); }
  get submitButton()   { return this.page.getByRole('button', { name: /join|create account/i }); }
  get successMessage() { return this.page.getByText(/welcome|account created/i); }

  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/account`);
    await this.joinUsLink.click();
  }

  async register(firstName: string, lastName: string, email: string, password: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
