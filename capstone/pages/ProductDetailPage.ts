import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class ProductDetailPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ──
  // TODO: add your locators as getters
  // Example: get productTitle() { return this.page.locator('...'); }

  // ── Actions ──
  async goto(handle: string) {
    await this.page.goto(`${BASE_URL}/dk/products/${handle}`);
  }

  // TODO: add action methods for selecting a size and adding to cart
}
