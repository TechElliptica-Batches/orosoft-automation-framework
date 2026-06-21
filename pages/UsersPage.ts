import type { Locator, Page } from "@playwright/test";
import type { UserPayload } from "../types/api.types";

export class UsersPage {
  readonly page: Page;
  readonly path = "/users";
  readonly addButton: Locator;
  readonly searchInput: Locator;
  readonly table: Locator;
  readonly refreshButton: Locator;
  readonly totalLabel: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly roleSelect: Locator;
  readonly statusSelect: Locator;
  readonly formSubmit: Locator;
  readonly formCancel: Locator;

  constructor(page: Page) {
    this.page = page;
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

  async goto(): Promise<void> {
    await this.page.goto(this.path);
    await this.table.waitFor({ state: "visible" });
  }

  async openCreateForm(): Promise<void> {
    await this.addButton.click();
    await this.firstNameInput.waitFor({ state: "visible" });
  }

  async fillUserForm(user: Partial<UserPayload>): Promise<void> {
    if (user.firstName !== undefined) await this.firstNameInput.fill(user.firstName);
    if (user.lastName !== undefined) await this.lastNameInput.fill(user.lastName);
    if (user.email !== undefined) await this.emailInput.fill(user.email);
    if (user.phone !== undefined) await this.phoneInput.fill(user.phone);
    if (user.role) await this.roleSelect.selectOption(user.role);
    if (user.status) await this.statusSelect.selectOption(user.status);
  }

  async submitForm(): Promise<void> {
    await this.formSubmit.click();
  }

  async createUser(user: Partial<UserPayload>): Promise<void> {
    await this.openCreateForm();
    await this.fillUserForm(user);
    await this.submitForm();
  }

  userRow(id: string): Locator {
    return this.page.getByTestId(`user-row-${id}`);
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    // Debounced search in the app (400ms)
    await this.page.waitForTimeout(500);
  }

  async expectTableLoaded(): Promise<void> {
    await this.table.waitFor({ state: "visible" });
  }
}
