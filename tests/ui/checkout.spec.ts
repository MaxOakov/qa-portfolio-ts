import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import { Errors, randomCustomer } from '../../src/data/testData';
import type { Customer } from '../../src/data/testData';

test.describe('Checkout', { tag: '@ui' }, () => {
  test.beforeEach(async () => {
    await allure.feature('Checkout');
  });

  test('End-to-end: buy two products', { tag: '@smoke' }, async ({ inventory, cartPage, checkoutPage }) => {
    await inventory.addToCart('Sauce Labs Backpack'); // $29.99
    await inventory.addToCart('Sauce Labs Bike Light'); // $9.99
    await inventory.openCart();

    await expect(cartPage.cartItems).toHaveCount(2);
    await cartPage.checkout();

    await checkoutPage.fillCustomer(randomCustomer());
    await checkoutPage.continue();
    await expect(checkoutPage.itemTotal).toHaveText('Item total: $39.98');

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  // Fixing check of errors for al fields
  // test('Checkout requires first name', async ({ inventory, cartPage, checkoutPage }) => {
  //   await inventory.addToCart('Sauce Labs Backpack');
  //   await inventory.openCart();
  //   await cartPage.checkout();

  //   await checkoutPage.fillCustomer(randomCustomer({ firstName: '' }));
  //   await checkoutPage.continue();
  //   await expect(checkoutPage.error).toHaveText(Errors.FIRST_NAME_REQUIRED);
  // });


  const requiredFields: { field: keyof Customer; error: string }[] = [
    { field: 'firstName', error: Errors.FIRST_NAME_REQUIRED },
    { field: 'lastName', error: Errors.LAST_NAME_REQUIRED },
    { field: 'postalCode', error: Errors.POSTAL_CODE_REQUIRED },
  ];

  for (const { field, error } of requiredFields) {
    test(`Checkout requires ${field}`, async ({ inventory, cartPage, checkoutPage }) => {
      await inventory.addToCart('Sauce Labs Backpack');
      await inventory.openCart();
      await cartPage.checkout();

      await checkoutPage.fillCustomer(randomCustomer({ [field]: '' }));
      await checkoutPage.continue();
      await expect(checkoutPage.error).toHaveText(error);
    });
  }
});
