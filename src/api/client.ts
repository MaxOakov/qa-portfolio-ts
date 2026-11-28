/**
 * Thin wrapper over Playwright's APIRequestContext for dummyjson.com.
 * Paths are relative: the base URL comes from the `api` project in playwright.config.ts.
 * Each call is wrapped in test.step so it shows up as a named step in the Allure report.
 */
import { test, type APIRequestContext, type APIResponse } from '@playwright/test';

export interface ProductPayload {
  title: string;
  price: number;
  category: string;
}

export class DummyJsonClient {
  constructor(private readonly request: APIRequestContext) {}

  login(username: string, password: string): Promise<APIResponse> {
    return test.step('POST /auth/login', () =>
      this.request.post('/auth/login', { data: { username, password } }),
    );
  }

  me(token: string): Promise<APIResponse> {
    return test.step('GET /auth/me', () =>
      this.request.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
    );
  }

  products(limit = 30, skip = 0): Promise<APIResponse> {
    return test.step(`GET /products?limit=${limit}&skip=${skip}`, () =>
      this.request.get('/products', { params: { limit, skip } }),
    );
  }

  product(productId: number): Promise<APIResponse> {
    return test.step(`GET /products/${productId}`, () => this.request.get(`/products/${productId}`));
  }

  search(query: string): Promise<APIResponse> {
    return test.step(`GET /products/search?q=${query}`, () =>
      this.request.get('/products/search', { params: { q: query } }),
    );
  }

  /** dummyjson only simulates creation: it echoes the payload with a new id but does not store it. */
  addProduct(payload: ProductPayload): Promise<APIResponse> {
    return test.step('POST /products/add', () => this.request.post('/products/add', { data: payload }));
  }
}
