import { test, expect } from '../../fixtures/auth.fixture';
import { BrowsingPage } from '../../pages/BrowsingPage';

test.describe('Product Browsing', () => {

  test('product listing — products are displayed on the store page', async ({ loggedInPage }) => {
    // TODO
  });

  test('product images — no broken images on the store page', async ({ loggedInPage }) => {
    // TODO
  });

  test('search — searching a product name returns matching results', async ({ loggedInPage }) => {
    // TODO
  });

  test('search no results — gibberish search shows no results message', async ({ loggedInPage }) => {
    // TODO
  });

  test('category filter — filtering shows only products from that category', async ({ loggedInPage }) => {
    // TODO
  });

});
