class ProductsPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = "/products";
    this.grid = page.getByTestId("products-grid");
    this.searchInput = page.getByTestId("products-search");
    this.refreshButton = page.getByTestId("products-refresh");
    this.totalLabel = page.getByTestId("products-total");
    this.selectedCount = page.getByTestId("products-selected-count");
  }

  async goto() {
    await this.page.goto(this.path);
    await this.grid.waitFor({ state: "visible" });
  }

  productCard(id) {
    return this.page.getByTestId(`product-card-${id}`);
  }

  productToggle(id) {
    return this.page.getByTestId(`product-toggle-${id}`);
  }

  async search(query) {
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(500);
  }

  async expectLoaded() {
    await this.grid.waitFor({ state: "visible" });
  }
}

module.exports = { ProductsPage };
