class DashboardPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.totalUsersStat = page.getByTestId("stat-total-users");
  }

  async expectLoaded() {
    await this.totalUsersStat.waitFor({ state: "visible" });
  }
}

module.exports = { DashboardPage };
