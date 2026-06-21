const { test, expect } = require("../../fixtures/testFixtures");
const { buildUser } = require("../../utils/testDataLoader");

test.describe("Users UI", () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test("displays users table after login", async ({ authenticatedPage, usersPage }) => {
    await usersPage.goto();
    await usersPage.expectTableLoaded();
    await expect(usersPage.totalLabel).toBeVisible();
  });

  test("creates a user via UI form", async ({ authenticatedPage, usersPage }) => {
    const user = buildUser({ firstName: "Playwright", lastName: "Tester" });

    await usersPage.goto();
    await usersPage.createUser(user);

    await expect(authenticatedPage.getByTestId("toast-success")).toBeVisible();
    await usersPage.search(user.email);
    await expect(authenticatedPage.getByText(user.email)).toBeVisible();
  });

  test("navigates to users from sidebar", async ({ authenticatedPage }) => {
    await authenticatedPage.getByTestId("nav-users").click();
    await expect(authenticatedPage.getByTestId("users-table")).toBeVisible();
  });
});
