import { Page, Locator } from '@playwright/test';

/**
 * BasePage — all Page Object classes extend this.
 * Provides shared helpers so each team's page classes stay lean.
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  protected getByRole(role: Parameters<Page['getByRole']>[0], options?: Parameters<Page['getByRole']>[1]) {
    return this.page.getByRole(role, options);
  }

  protected getByLabel(text: string) {
    return this.page.getByLabel(text);
  }

  protected getByText(text: string) {
    return this.page.getByText(text);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  abstract goto(): Promise<void>;
}
