import { expect, test as base } from '@playwright/test';
import { DummyJsonClient } from '../api/client';
import { SauceUsers } from '../data/testData';
import { CartPage, CheckoutPage } from '../pages/CheckoutPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

// Fixtures are created lazily: a test only gets what it lists in its arguments, and every
// test gets a fresh browser context, so cart and login state never leak between tests.
interface Fixtures {
  loginPage: LoginPage;
  /** Logged-in standard user on the products page. */
  inventory: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  api: DummyJsonClient;
}

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(await new LoginPage(page).open());
  },

  inventory: async ({ loginPage }, use) => {
    await loginPage.login(SauceUsers.STANDARD);
    const inventory = new InventoryPage(loginPage.page);
    await expect(inventory.items.first()).toBeVisible(); // чекаємо товари ДО тесту
    await use(inventory);
},

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // `request` is Playwright's built-in APIRequestContext, using the project's baseURL.
  api: async ({ request }, use) => {
    await use(new DummyJsonClient(request));
  },
});

export { expect } from '@playwright/test';
