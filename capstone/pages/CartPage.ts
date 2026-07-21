import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ──
  // TODO: add your locators as getters
  // Example: get cartItems() { return this.page.locator('...'); }

  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/cart`);
  }

  // TODO: add action methods for removing items
}
