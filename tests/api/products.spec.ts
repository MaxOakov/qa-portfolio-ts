import * as allure from 'allure-js-commons';
import { expect, test } from '../../src/fixtures';
import { faker } from '../../src/data/testData';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
  description?: string;
}

interface ProductList {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

function expectProductSchema(product: unknown): void {
  expect(product).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      title: expect.any(String),
      price: expect.any(Number),
      category: expect.any(String),
      stock: expect.any(Number),
    }),
  );
  // expect.any(Number) also accepts floats, so check separately that the id and stock are integers.
  expect(Number.isInteger((product as Product).id)).toBe(true);
  expect(Number.isInteger((product as Product).stock)).toBe(true);
}

test.describe('API: Products', { tag: '@api' }, () => {
  test.beforeEach(async () => {
    await allure.feature('API: Products');
  });

  test('Product list respects limit and has a valid schema', { tag: '@smoke' }, async ({ api }) => {
    const resp = await api.products(10);
    expect(resp.status()).toBe(200);
    const body = (await resp.json()) as ProductList;
    expect(body.limit).toBe(10);
    expect(body.products).toHaveLength(10);
    body.products.forEach(expectProductSchema);
  });

  test('Pagination: pages do not overlap', async ({ api }) => {
    const ids = async (skip: number) =>
      ((await (await api.products(5, skip)).json()) as ProductList).products.map((p) => p.id);
    const page1 = await ids(0);
    const page2 = new Set(await ids(5));
    expect(page1.filter((id) => page2.has(id))).toEqual([]);
  });

  test('Get single product by id', async ({ api }) => {
    const resp = await api.product(1);
    expect(resp.status()).toBe(200);
    const body = (await resp.json()) as Product;
    expectProductSchema(body);
    expect(body.id).toBe(1);
  });

  // Boundary values: ids start at 1, and 99999 is far past the end of the catalog.
  for (const productId of [0, 99999]) {
    test(`Non-existent product returns 404: id=${productId}`, async ({ api }) => {
      const resp = await api.product(productId);
      expect(resp.status()).toBe(404);
      expect((await resp.json()).message).toContain('not found');
    });
  }

  test('Search returns only relevant products', async ({ api }) => {
    const resp = await api.search('phone');
    expect(resp.status()).toBe(200);
    const { products } = (await resp.json()) as ProductList;
    expect(products.length, 'search returned nothing').toBeGreaterThan(0);
    // dummyjson matches the query against title, description and category, not only the title.
    for (const p of products) {
      const text = `${p.title} ${p.description ?? ''} ${p.category ?? ''}`.toLowerCase();
      expect(text).toContain('phone');
    }
  });

  test('Create product returns the sent data with a new id', async ({ api }) => {
    const payload = { title: `QA ${faker.word.noun()}`, price: 19.99, category: 'testing' };
    const resp = await api.addProduct(payload);
    expect(resp.status()).toBe(201);
    const body = await resp.json();
    expect(body.id).toBeTruthy();
    // toMatchObject ignores extra fields in the response and only checks the sent ones.
    expect(body).toMatchObject(payload);
  });
});
