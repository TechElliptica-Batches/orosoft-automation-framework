import type { Locator, Page } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;
  readonly totalUsersStat: Locator;

  constructor(page: Page) {
    this.page = page;
    this.totalUsersStat = page.getByTestId("stat-total-users");
  }

  async expectLoaded(): Promise<void> {
    await this.totalUsersStat.waitFor({ state: "visible" });
  }
}
