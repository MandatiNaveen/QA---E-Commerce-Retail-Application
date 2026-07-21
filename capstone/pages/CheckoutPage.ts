import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ──
  // TODO: add your locators as getters
  // Example: get firstNameInput() { return this.page.getByLabel('First name'); }

  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/checkout`);
  }

  // TODO: add action methods for filling shipping address and placing order
}
