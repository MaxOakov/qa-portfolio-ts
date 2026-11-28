import { test } from '@playwright/test';
import type { Customer } from '../data/testData';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  protected readonly path = '/cart.html';

  readonly cartItems = this.page.locator('.cart_item');

  async checkout(): Promise<void> {
    await test.step('Proceed to checkout', () => this.byTestId('checkout').click());
  }
}

export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';

  readonly error = this.byTestId('error');
  readonly completeHeader = this.byTestId('complete-header');
  readonly itemTotal = this.page.locator('.summary_subtotal_label');

  async fillCustomer(customer: Customer): Promise<void> {
    await test.step('Fill customer info', async () => {
      await this.byTestId('firstName').fill(customer.firstName);
      await this.byTestId('lastName').fill(customer.lastName);
      await this.byTestId('postalCode').fill(customer.postalCode);
    });
  }

  async continue(): Promise<void> {
    await test.step('Continue to overview', () => this.byTestId('continue').click());
  }

  async finish(): Promise<void> {
    await test.step('Finish order', () => this.byTestId('finish').click());
  }
}
