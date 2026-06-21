const { test, expect } = require("../../fixtures/testFixtures");

test.describe("Login UI", () => {
  test("shows login form on unauthenticated visit", async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.expectOnLoginPage();
    await expect(page.getByTestId("login-submit")).toBeVisible();
  });

  test("logs in with valid admin credentials", async ({ page, loginPage, dashboardPage, authData }) => {
    await loginPage.goto();
    await loginPage.login(authData.validAdmin.email, authData.validAdmin.password);

    await dashboardPage.expectLoaded();
    await expect(page.getByTestId("nav-dashboard")).toBeVisible();
  });

  test("shows error toast for invalid credentials", async ({ page, loginPage, authData }) => {
    await loginPage.goto();
    await loginPage.login(authData.invalidCredentials.email, authData.invalidCredentials.password);

    await expect(page.getByTestId("toast-error")).toBeVisible();
    await loginPage.expectOnLoginPage();
  });
});
