import { test, expect } from '../../fixtures/auth.fixture';
import { CartPage } from '../../pages/CartPage';

test.describe('Shopping Cart', () => {

  test('add to cart — item appears in cart with correct name', async ({ loggedInPage }) => {
    // TODO
  });

  test('cart total — price is displayed in the cart', async ({ loggedInPage }) => {
    // TODO
  });

  test('remove item — cart shows empty state after removing the only item', async ({ loggedInPage }) => {
    // TODO
  });

  test('empty cart — empty state message is shown when cart has no items', async ({ loggedInPage }) => {
    // TODO
  });

  test('checkout button — visible when cart has items', async ({ loggedInPage }) => {
    // TODO
  });

});
