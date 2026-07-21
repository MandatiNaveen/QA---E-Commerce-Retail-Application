import { test, expect } from '../../fixtures/auth.fixture';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Checkout & Order', () => {

  test('proceed to checkout — cart checkout button navigates to checkout page', async ({ loggedInPage }) => {
    // TODO
  });

  test('checkout — shipping address form fields are visible', async ({ loggedInPage }) => {
    // TODO
  });

  test('checkout — fill shipping address and continue to next step', async ({ loggedInPage }) => {
    // TODO
  });

  test('order confirmation — success page shows confirmation message', async ({ loggedInPage }) => {
    // TODO
  });

  test('order reference — confirmation page displays an order number', async ({ loggedInPage }) => {
    // TODO
  });

});
