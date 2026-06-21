const { test, expect } = require("../../fixtures/testFixtures");
const { AuthenticationException } = require("../../exceptions/customExceptions");

test.describe("Products API", () => {
  test("GET /products requires authentication", async ({ productsApi }) => {
    await expect(productsApi.listProducts()).rejects.toBeInstanceOf(AuthenticationException);
  });

  test("GET /products returns paginated list", async ({ authenticatedProductsApi, productsData }) => {
    const result = await authenticatedProductsApi.listProducts(productsData.listQueryDefaults);

    expect(result.items).toBeInstanceOf(Array);
    expect(result.total).toBeGreaterThanOrEqual(0);
    expect(result.pageSize).toBeGreaterThan(0);
  });

  test("GET /products/:id returns product details", async ({ authenticatedProductsApi }) => {
    const list = await authenticatedProductsApi.listProducts({ page: 1, pageSize: 1 });
    test.skip(list.items.length === 0, "No seeded products available");

    const product = list.items[0];
    const fetched = await authenticatedProductsApi.getProduct(product.id);

    expect(fetched.id).toBe(product.id);
    expect(fetched.name).toBe(product.name);
  });

  test("GET /me/selected-products returns productIds array", async ({ authenticatedUsersApi }) => {
    const selection = await authenticatedUsersApi.getSelectedProducts();
    expect(selection.productIds).toBeInstanceOf(Array);
  });

  test("PUT /me/selected-products saves selections", async ({
    authenticatedUsersApi,
    authenticatedProductsApi
  }) => {
    const list = await authenticatedProductsApi.listProducts({ page: 1, pageSize: 2 });
    test.skip(list.items.length === 0, "No seeded products available");

    const productIds = list.items.map((p) => p.id);
    const saved = await authenticatedUsersApi.setSelectedProducts(productIds);

    expect(saved.productIds).toEqual(productIds);

    await authenticatedUsersApi.setSelectedProducts([]);
  });
});
