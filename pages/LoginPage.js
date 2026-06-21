const { env } = require("../config/environment");

class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.path = "/login";
    this.emailInput = page.getByTestId("login-email");
    this.passwordInput = page.getByTestId("login-password");
    this.submitButton = page.getByTestId("login-submit");
    this.form = page.getByTestId("login-form");
  }

  async goto() {
    await this.page.goto(this.path);
    await this.form.waitFor({ state: "visible" });
  }

  async login(email = env.adminEmail, password = env.adminPassword) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectOnLoginPage() {
    await this.form.waitFor({ state: "visible" });
  }
}

module.exports = { LoginPage };
