import { Page } from '@playwright/test';
import { BASE_URL } from '../fixtures/test-data';

/**
 * Generates a unique email for registration tests.
 * Usage: const email = generateEmail('team1');
 */
export function generateEmail(prefix = 'test'): string {
  return `${prefix}+${Date.now()}@test.com`;
}

/**
 * Clears all items from the cart.
 * Call this in beforeEach for cart and checkout tests.
 */
export async function clearCart(page: Page): Promise<void> {
  await page.goto(`${BASE_URL}/dk/cart`);
  // TODO: find and click all remove buttons until cart is empty
}
