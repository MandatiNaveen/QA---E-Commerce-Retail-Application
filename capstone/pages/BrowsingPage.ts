import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class BrowsingPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ──
  // TODO: add your locators as getters
  // Example: get productCards() { return this.page.locator('...'); }

  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/store`);
  }

  // TODO: add action methods for search and category filter
}
