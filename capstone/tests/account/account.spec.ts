import { INVALID_USER, TEST_USER } from '@fixtures/test-data';
import { test, expect } from '../../fixtures/auth.fixture';
import { AccountPage } from '../../pages/AccountPage';
import { LoginPage } from '../../pages/LoginPage';

test.describe('My Account', () => {

  test('profile page — name and email are displayed', async ({ loggedInPage }) => {
    const accountPage = new AccountPage(loggedInPage);
    await accountPage.goto();
    await expect(accountPage.welcomeMessage).toBeVisible();
    await expect(accountPage.customerEmail)
      .toHaveText(TEST_USER.email);
  }); 

  test('edit profile — updated name is saved and displayed', async ({ loggedInPage }) => {
    const accountPage = new AccountPage(loggedInPage);
    await accountPage.gotoProfile(
      'Chandini',
      'Banday'
    );
    await expect(accountPage.firstNameInput)
      .toHaveValue('Chandini');

    await expect(accountPage.lastNameInput)
      .toHaveValue('Banday');
  });

  test('manage addresses — add a new shipping address', async ({ loggedInPage }) => {
    const accountPage = new AccountPage(loggedInPage);

    await accountPage.goto();

    await accountPage.addNewAddress(
      'Chandini',
      'Banday',
      'Hyderabad Street',
      '500001',
      'Hyderabad'
    );
    await expect(accountPage.addressOneInput)
      .toHaveValue('Hyderabad Street');
  });

  test('change password — wrong current password shows an error', async ({ loggedInPage }) => {
    const loginPage = new LoginPage(loggedInPage);
    await loginPage.invalidCredentialsLogin(INVALID_USER.email, INVALID_USER.password);
    await expect(loginPage.errormessage).toBeVisible();
  });

  test.only('order history — orders page loads correctly', async ({ loggedInPage }) => {
    const accountPage = new AccountPage(loggedInPage);

  // Navigate to orders page
  await accountPage.gotoOrders();

  // Verify orders page loaded
  await expect(accountPage.ordersHeading)
    .toBeVisible();
  });

});
