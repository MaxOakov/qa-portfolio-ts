import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import { Errors, SAUCE_PASSWORD, SauceUsers, UI_BASE_URL } from '../../src/data/testData';

test.describe('Login', { tag: '@ui' }, () => {
  test.beforeEach(async () => {
    await allure.feature('Login');
  });

  test('Standard user can log in', { tag: '@smoke' }, async ({ loginPage, page }) => {
    await loginPage.login(SauceUsers.STANDARD);
    await expect(page).toHaveURL(`${UI_BASE_URL}/inventory.html`);
  });

  test('Locked-out user sees an error', async ({ loginPage }) => {
    await loginPage.login(SauceUsers.LOCKED_OUT);
    await expect(loginPage.error).toHaveText(Errors.LOCKED_OUT);
  });

  const invalidCases = [
    { username: SauceUsers.STANDARD, password: 'wrong_password', error: Errors.WRONG_CREDENTIALS },
    { username: 'unknown_user', password: SAUCE_PASSWORD, error: Errors.WRONG_CREDENTIALS },
    { username: '', password: SAUCE_PASSWORD, error: Errors.USERNAME_REQUIRED },
    { username: SauceUsers.STANDARD, password: '', error: Errors.PASSWORD_REQUIRED },
    { username: "' OR 1=1 --", password: SAUCE_PASSWORD, error: Errors.WRONG_CREDENTIALS }, // injection attempt
  ];

  for (const { username, password, error } of invalidCases) {
    test(`Invalid credentials are rejected: '${username}' / '${password}'`, async ({ loginPage }) => {
      await loginPage.login(username, password);
      await expect(loginPage.error).toHaveText(error);
    });
  }

  test('Protected page is not accessible without login', async ({ page }) => {
    // Uses the raw `page` fixture on purpose: no login step, start on a protected URL.
    // saucedemo redirects back to the login page and shows an error.
    await page.goto('/inventory.html');
    await expect(page.getByTestId('error')).toContainText('You can only access');
  });
});
