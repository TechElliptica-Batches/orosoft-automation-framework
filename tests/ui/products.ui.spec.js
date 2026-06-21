const { test, expect } = require("../../fixtures/testFixtures");

test.describe("Products UI", () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test("displays products grid after login", async ({ authenticatedPage, productsPage }) => {
    await productsPage.goto();
    await productsPage.expectLoaded();
    await expect(productsPage.totalLabel).toBeVisible();
  });

  test("navigates to products from sidebar", async ({ authenticatedPage, productsPage }) => {
    await authenticatedPage.getByTestId("nav-products").click();
    await productsPage.expectLoaded();
  });
});
