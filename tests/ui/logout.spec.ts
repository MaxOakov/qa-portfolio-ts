import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import { UI_BASE_URL } from '../../src/data/testData';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Logout', { tag: '@ui' }, () => {
  test.beforeEach(async () => {
    await allure.feature('Login');
  });

  test('User is redirected to login page after logout', async ({ inventory, page }) => {
    await inventory.logout();

    const loginPage = new LoginPage(page);
    await expect(page).toHaveURL(`${UI_BASE_URL}/`);
    await expect(loginPage.loginButton).toBeVisible();

    await page.goto('/inventory.html');
    await expect(loginPage.error).toContainText('You can only access');
  });
});
