import { test } from '@playwright/test';
import { SAUCE_PASSWORD } from '../data/testData';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/';

  readonly username = this.byTestId('username');
  readonly password = this.byTestId('password');
  readonly loginButton = this.byTestId('login-button');
  readonly error = this.byTestId('error');

  async login(username: string, password: string = SAUCE_PASSWORD): Promise<void> {
    await test.step(`Log in as '${username}'`, async () => {
      await this.username.fill(username);
      await this.password.fill(password);
      await this.loginButton.click();
    });
  }
}
