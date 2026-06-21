class UsersPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = "/users";
    this.addButton = page.getByTestId("users-add");
    this.searchInput = page.getByTestId("users-search");
    this.table = page.getByTestId("users-table");
    this.refreshButton = page.getByTestId("users-refresh");
    this.totalLabel = page.getByTestId("users-total");
    this.firstNameInput = page.getByTestId("user-firstName");
    this.lastNameInput = page.getByTestId("user-lastName");
    this.emailInput = page.getByTestId("user-email");
    this.phoneInput = page.getByTestId("user-phone");
    this.roleSelect = page.getByTestId("user-role");
    this.statusSelect = page.getByTestId("user-status");
    this.formSubmit = page.getByTestId("user-form-submit");
    this.formCancel = page.getByTestId("user-form-cancel");
  }

  async goto() {
    await this.page.goto(this.path);
    await this.table.waitFor({ state: "visible" });
  }

  async openCreateForm() {
    await this.addButton.click();
    await this.firstNameInput.waitFor({ state: "visible" });
  }

  async fillUserForm(user) {
    if (user.firstName !== undefined) await this.firstNameInput.fill(user.firstName);
    if (user.lastName !== undefined) await this.lastNameInput.fill(user.lastName);
    if (user.email !== undefined) await this.emailInput.fill(user.email);
    if (user.phone !== undefined) await this.phoneInput.fill(user.phone);
    if (user.role) await this.roleSelect.selectOption(user.role);
    if (user.status) await this.statusSelect.selectOption(user.status);
  }

  async submitForm() {
    await this.formSubmit.click();
  }

  async createUser(user) {
    await this.openCreateForm();
    await this.fillUserForm(user);
    await this.submitForm();
  }

  userRow(id) {
    return this.page.getByTestId(`user-row-${id}`);
  }

  async search(query) {
    await this.searchInput.fill(query);
    // Debounced search in the app (400ms)
    await this.page.waitForTimeout(500);
  }

  async expectTableLoaded() {
    await this.table.waitFor({ state: "visible" });
  }
}

module.exports = { UsersPage };
