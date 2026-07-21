/**
 * Full E2E Journey — skeleton agreed on Day 1.
 * Each team fills in their section. Do NOT change the overall flow.
 * Run: npx playwright test tests/e2e/
 */
import { test, expect } from '@playwright/test';
import { BASE_URL, TEST_USER } from '../../fixtures/test-data';
import { LoginPage }         from '../../pages/LoginPage';
import { BrowsingPage }      from '../../pages/BrowsingPage';
import { ProductDetailPage } from '../../pages/ProductDetailPage';
import { CartPage }          from '../../pages/CartPage';
import { CheckoutPage }      from '../../pages/CheckoutPage';
import { AccountPage }       from '../../pages/AccountPage';

test('full user journey — login, browse, add to cart, checkout, verify order', async ({ page }) => {

  // ── Trainer: Login ────────────────────────────────────────────────
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(TEST_USER.email, TEST_USER.password);

  // ── Team 2: Browse ────────────────────────────────────────────────
  // TODO: Team 2 — verify products are visible on the store page

  // ── Team 3: Open product and add to cart ──────────────────────────
  // TODO: Team 3 — navigate to a product, select size, add to cart

  // ── Team 4: Verify cart ───────────────────────────────────────────
  // TODO: Team 4 — open cart, verify item and price are shown

  // ── Team 5: Checkout ──────────────────────────────────────────────
  // TODO: Team 5 — complete checkout and verify order confirmation

  // ── Team 1: Verify order in account ──────────────────────────────
  // TODO: Team 1 — go to order history, verify the order is listed

  // ── Trainer: Logout ───────────────────────────────────────────────
  await page.goto(`${BASE_URL}/dk/account`);
  await page.getByRole('button', { name: /log out|sign out/i }).click();

});
