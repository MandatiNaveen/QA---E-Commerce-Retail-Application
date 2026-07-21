import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

get emailInput() {
    return this.page.locator('[data-testid="email-input"]');
  }

  get passwordInput() {
    return this.page.locator('[data-testid="password-input"]');
  }

  get submitButton() {
    return this.page.locator('[data-testid="sign-in-button"]');
  }

  get welcomeMessage() {
    return this.page.locator('[data-testid="welcome-message"]');
  }
 get logout(){
    return this.page.locator('(//button[@data-testid="logout-button"])[2]');
  }
  get errormessage(){
    return this.page.locator('//div[@data-testid="login-error-message"]');
  }
  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/account`);
  }

  async login(email: string, password: string) {

    await this.emailInput.waitFor({
      state: 'visible'
    });

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await this.submitButton.click();

    await this.welcomeMessage.waitFor({
      state: 'visible'
    });
  }
async invalidCredentialsLogin(email: string, password: string) {
    await this.page.goto(`${BASE_URL}/dk/account`);
    await this.logout.click();
    
    await this.emailInput.waitFor({
      state: 'visible'
    });

    await this.emailInput.fill(email);

    await this.passwordInput.fill(password);

    await this.submitButton.click();

    await this.errormessage.waitFor({
      state: 'visible'
    });
  }

  async loginExpectError(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
