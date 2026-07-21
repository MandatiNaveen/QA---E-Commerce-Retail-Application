/**
 * Pre-built by the trainer. Do not modify.
 *
 * This fixture logs in as TEST_USER before every test that uses it.
 * All 5 teams import `test` from here instead of '@playwright/test'.
 *
 * Usage:
 *   import { test, expect } from '../../fixtures/auth.fixture';
 *
 *   test('my test', async ({ loggedInPage }) => {
 *     // page is already logged in — go straight to your module
 *   });
 */

import { test as base, Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TEST_USER } from './test-data';

type AuthFixtures = {
  loggedInPage: Page;
};

export const test = base.extend<AuthFixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(TEST_USER.email, TEST_USER.password);
    await use(page);
  },
});

export { expect };
