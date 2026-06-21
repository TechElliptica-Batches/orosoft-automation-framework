import type { Locator, Page } from "@playwright/test";
import { env } from "../config/environment";

export class LoginPage {
  readonly page: Page;
  readonly path = "/login";
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly form: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId("login-email");
    this.passwordInput = page.getByTestId("login-password");
    this.submitButton = page.getByTestId("login-submit");
    this.form = page.getByTestId("login-form");
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
    await this.form.waitFor({ state: "visible" });
  }

  async login(email = env.adminEmail, password = env.adminPassword): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectOnLoginPage(): Promise<void> {
    await this.form.waitFor({ state: "visible" });
  }
}
