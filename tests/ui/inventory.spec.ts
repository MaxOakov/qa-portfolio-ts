import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import type { SortOption } from '../../src/pages/InventoryPage';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Products & Cart', { tag: '@ui' }, () => {
  test.beforeEach(async () => {
    await allure.feature('Products & Cart');
  });

  test('Catalog shows 6 products', async ({ inventory }) => {
    await expect(inventory.items).toHaveCount(6);
  });

  const priceSorts: { option: SortOption; descending: boolean }[] = [
    { option: 'lohi', descending: false },
    { option: 'hilo', descending: true },
  ];

  for (const { option, descending } of priceSorts) {
    test(`Sort by price: ${option}`, async ({ inventory }) => {
      await inventory.sortBy(option);
      const prices = await inventory.prices();
      const expected = [...prices].sort((a, b) => (descending ? b - a : a - b));
      expect(prices).toEqual(expected);
    });
  }

  test('Sort by name: Z to A', async ({ inventory }) => {
    await inventory.sortBy('za');
    const names = await inventory.names();
    // Default sort() compares by UTF-16 code units, matching Python's sorted().
    expect(names).toEqual([...names].sort().reverse());
  });

  test('Cart badge updates when adding and removing items', { tag: '@smoke' }, async ({ inventory }) => {
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toHaveText('2');

    await inventory.removeFromCart(BACKPACK);
    await expect(inventory.cartBadge).toHaveText('1');

    await inventory.removeFromCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toBeHidden();
  });

  test('Cart persists after page reload', async ({ inventory, page }) => {
    await inventory.addToCart(BACKPACK);
    // saucedemo keeps the cart in localStorage, so it should survive a reload.
    await page.reload();
    await expect(inventory.cartBadge).toHaveText('1');
  });

  test('All product prices are positive', async ({ inventory }) => {
    const prices = await inventory.prices();
    expect(prices.length, 'no prices found on the page').toBeGreaterThan(0);
    expect(prices.filter((p) => p <= 0)).toEqual([]);
  });

});
