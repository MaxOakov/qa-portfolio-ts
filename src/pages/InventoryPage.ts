import { expect, test } from '@playwright/test';
import { BasePage } from './BasePage';

/** `value` attributes of the sort <select>: name A-Z, name Z-A, price low-high, price high-low. */
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';

  readonly items = this.page.locator('.inventory_item');
  readonly itemNames = this.page.locator('.inventory_item_name');
  readonly itemPrices = this.page.locator('.inventory_item_price');
  readonly cartBadge = this.page.locator('.shopping_cart_badge');
  readonly cartLink = this.page.locator('.shopping_cart_link');
  readonly sortDropdown = this.byTestId('product-sort-container');
  readonly menuButton = this.page.locator('#react-burger-menu-btn');
  readonly logoutLink = this.byTestId('logout-sidebar-link');

  /** saucedemo builds button test ids from the product name: "Sauce Labs Backpack" -> "sauce-labs-backpack". */
  private static slug(productName: string): string {
    return productName.toLowerCase().replaceAll(' ', '-');
  }

  async addToCart(productName: string): Promise<void> {
    await test.step(`Add '${productName}' to cart`, () =>
      this.byTestId(`add-to-cart-${InventoryPage.slug(productName)}`).click(),
    );
  }

  async removeFromCart(productName: string): Promise<void> {
    await test.step(`Remove '${productName}' from cart`, () =>
      this.byTestId(`remove-${InventoryPage.slug(productName)}`).click(),
    );
  }

  async sortBy(option: SortOption): Promise<void> {
    await test.step(`Sort products by '${option}'`, async () => {
      await this.sortDropdown.selectOption(option);
    });
  }

  /** Prices in display order, parsed from text like "$29.99". */
  async prices(): Promise<number[]> {
    const texts = await this.itemPrices.allInnerTexts();
    return texts.map((p) => Number.parseFloat(p.replace('$', '')));
  }

  names(): Promise<string[]> {
    return this.itemNames.allInnerTexts();
  }

  async openCart(): Promise<void> {
    await test.step('Open cart', () => this.cartLink.click());
  }

  async logout(): Promise<void> {
    await test.step('Log out', async () => {
      // Mouse clicks on the burger button were unreliable in automation
      // (page jumped while scrolling, menu did not open). Keyboard activation
      // is a real user interaction and does not depend on coordinates.
      await this.menuButton.press('Enter');
      await expect(this.logoutLink).toBeVisible();
      await this.logoutLink.click();
    });
  }
}
