import type { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(readonly page: Page) {}

  /** Navigates relative to the project's baseURL and returns the page object, so calls can be chained. */
  async open(): Promise<this> {
    await this.page.goto(this.path);
    return this;
  }

  /** saucedemo marks elements with data-test attributes (testIdAttribute is set in the config). */
  protected byTestId(value: string): Locator {
    return this.page.getByTestId(value);
  }
}
