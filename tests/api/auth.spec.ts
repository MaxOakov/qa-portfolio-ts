import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import { ApiUsers } from '../../src/data/testData';

interface LoginResponse {
  id: number;
  username: string;
  accessToken: string;
}

test.describe('API: Auth', { tag: '@api' }, () => {
  test.beforeEach(async () => {
    await allure.feature('API: Auth');
  });

  test('Login returns a token that grants access to /auth/me', { tag: '@smoke' }, async ({ api }) => {
    const resp = await api.login(ApiUsers.VALID.username, ApiUsers.VALID.password);
    expect(resp.status()).toBe(200);
    const body = (await resp.json()) as LoginResponse;
    expect(body.username).toBe(ApiUsers.VALID.username);
    expect(body.accessToken).toBeTruthy();

    const me = await api.me(body.accessToken);
    expect(me.status()).toBe(200);
    expect((await me.json()).id).toBe(body.id);
  });

  test('Invalid credentials return 400', async ({ api }) => {
    const resp = await api.login(ApiUsers.VALID.username, 'wrong-password');
    expect(resp.status()).toBe(400);
    expect((await resp.json()).message).toBe('Invalid credentials');
  });

  test('/auth/me without a valid token is rejected', async ({ api }) => {
    const resp = await api.me('not-a-real-token');
    expect(resp.status()).toBe(401);
    expect((await resp.json()).message).toBe('Invalid/Expired Token!');
  });
});
