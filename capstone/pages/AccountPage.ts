import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URL } from '../fixtures/test-data';

export class AccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // ── Locators ── 
  get browseTheCatalog() {
    return this.page.locator("//button[text()='Browse the catalog']");
  }

  get menu() {
    return this.page.locator('//button[@data-testid="nav-menu-button"]');
  }

  get account() {
    return this.page.locator('//a[@data-testid="account-link"]');
  }

  get headerAccount() {
    return this.page.locator('//a[@data-testid="nav-account-link"]');
  }

  get email() {
    return this.page.locator('//input[@data-testid="email-input"]');
  }

  get password() {
    return this.page.locator('//input[@data-testid="password-input"]');
  }

  get signIn() {
    return this.page.locator('//button[@data-testid="sign-in-button"]');
  }

  get welcomeMessage() {
    return this.page.locator('//span[@data-testid="welcome-message"]');
  }

  get customerEmail() {
    return this.page.locator('//span[@data-testid="customer-email"]');
  }

  get profileLink() {
    return this.page.locator('//a[@data-testid="profile-link"]');
  }

  get nameUpdateButton() {
    return this.page.locator('(//button[@data-testid="edit-button"])[1]');
  }

  get emailUpdateButton() {
    return this.page.locator('(//button[@data-testid="edit-button"])[2]');
  }

  get phoneUpdateButton() {
    return this.page.locator('(//button[@data-testid="edit-button"])[3]');
  }

  get firstNameInput() {
    return this.page.locator('//input[@data-testid="first-name-input"]');
  }

  get lastNameInput() {
    return this.page.locator('//input[@data-testid="last-name-input"]');
  }

  get saveChangesButton() {
    return this.page.locator('(//button[@data-testid="save-button"])[1]');
  }

  get addressLink() {
  return this.page
    .getByTestId('account-nav')
    .getByTestId('addresses-link');
}

  get addAddressButton() {
    return this.page.locator('//button[@data-testid="add-address-button"]');
  }

  get addressFirstNameInput() {
    return this.page.locator('//input[@data-testid="first-name-input"]');
  }

  get addressLastNameInput() {
    return this.page.locator('//input[@data-testid="last-name-input"]');
  }

  get addressOneInput() {
    return this.page.locator('//input[@data-testid="address-1-input"]');
  }

  get postalCodeInput() {
    return this.page.locator('//input[@data-testid="postal-code-input"]');
  }

  get cityInput() {
    return this.page.locator('//input[@data-testid="city-input"]');
  }

  get saveAddressButton() {
    return this.page.locator('//button[@data-testid="save-button"]');
  }
 get ordersHeading() {
  return this.page.locator('h1');
}
  // ── Actions ──
  async goto() {
    await this.page.goto(`${BASE_URL}/dk/account`);
  }
  async gotoProfile(firstName: string, lastName: string) {
    await this.page.goto(`${BASE_URL}/dk/account/profile`);
    await this.profileLink.click();
    await this.nameUpdateButton.click();
    await this.page.waitForTimeout(3000); // Wait for the input fields to be interactable
    await this.firstNameInput.clear();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.clear();
    await this.lastNameInput.fill(lastName);
    await this.saveChangesButton.click();
  }
  async addNewAddress(
  firstName: string,
  lastName: string,
  address: string,
  postalCode: string,
  city: string
) {

  await this.addressLink.click();

  await this.addAddressButton.click();

  await this.addressFirstNameInput.fill(firstName);

  await this.addressLastNameInput.fill(lastName);

  await this.addressOneInput.fill(address);

  await this.postalCodeInput.fill(postalCode);

  await this.cityInput.fill(city);

  await this.saveAddressButton.click();
}



  async gotoOrders() {
    await this.page.goto(`${BASE_URL}/dk/account/orders`);



  }

  // TODO: add action methods for edit name, add address, change password
}
