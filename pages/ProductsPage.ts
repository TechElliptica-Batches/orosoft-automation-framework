import type { Locator, Page } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly path = "/products";
  readonly grid: Locator;
  readonly searchInput: Locator;
  readonly refreshButton: Locator;
  readonly totalLabel: Locator;
  readonly selectedCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.grid = page.getByTestId("products-grid");
    this.searchInput = page.getByTestId("products-search");
    this.refreshButton = page.getByTestId("products-refresh");
    this.totalLabel = page.getByTestId("products-total");
    this.selectedCount = page.getByTestId("products-selected-count");
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
    await this.grid.waitFor({ state: "visible" });
  }

  productCard(id: string): Locator {
    return this.page.getByTestId(`product-card-${id}`);
  }

  productToggle(id: string): Locator {
    return this.page.getByTestId(`product-toggle-${id}`);
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.page.waitForTimeout(500);
  }

  async expectLoaded(): Promise<void> {
    await this.grid.waitFor({ state: "visible" });
  }
}
