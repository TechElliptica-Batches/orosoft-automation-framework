const base = require("@playwright/test");
const { env } = require("../config/environment");
const { AuthApiClient } = require("../api/clients/authApiClient");
const { UsersApiClient } = require("../api/clients/usersApiClient");
const { ProductsApiClient } = require("../api/clients/productsApiClient");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { UsersPage } = require("../pages/UsersPage");
const { ProductsPage } = require("../pages/ProductsPage");
const testData = require("../utils/testDataLoader");

const test = base.test.extend({
  /** Resolved environment config */
  envConfig: async ({}, use) => {
    await use(env);
  },

  /** Raw auth test data from JSON */
  authData: async ({}, use) => {
    await use(testData.auth());
  },

  /** Raw users test data from JSON */
  usersData: async ({}, use) => {
    await use(testData.users());
  },

  /** Raw products test data from JSON */
  productsData: async ({}, use) => {
    await use(testData.products());
  },

  /** Unauthenticated Users API client */
  usersApi: async ({ request }, use) => {
    const client = new UsersApiClient(request, env.usersApiBaseUrl);
    await use(client);
  },

  /** Unauthenticated Products API client */
  productsApi: async ({ request }, use) => {
    const client = new ProductsApiClient(request, env.productsApiBaseUrl);
    await use(client);
  },

  /** Auth API client (no token required for login) */
  authApi: async ({ request }, use) => {
    const client = new AuthApiClient(request, env.usersApiBaseUrl);
    await use(client);
  },

  /** JWT token obtained via admin login */
  authToken: async ({ authApi, authData }, use) => {
    const session = await authApi.login(authData.validAdmin);
    await use(session.token);
  },

  /** Authenticated Users API client */
  authenticatedUsersApi: async ({ request, authToken }, use) => {
    const client = new UsersApiClient(request, env.usersApiBaseUrl, authToken);
    await use(client);
  },

  /** Authenticated Products API client */
  authenticatedProductsApi: async ({ request, authToken }, use) => {
    const client = new ProductsApiClient(request, env.productsApiBaseUrl, authToken);
    await use(client);
  },

  /** Page object: login */
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  /** Page object: dashboard */
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  /** Page object: users */
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },

  /** Page object: products */
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  /**
   * Browser page with admin session (localStorage token set after UI login).
   * Skips login if already authenticated.
   */
  authenticatedPage: async ({ page, loginPage, dashboardPage, authData }, use) => {
    await page.goto("/");
    const onLogin = await page.getByTestId("login-form").isVisible().catch(() => false);

    if (onLogin) {
      await loginPage.login(authData.validAdmin.email, authData.validAdmin.password);
    }

    await dashboardPage.expectLoaded();
    await use(page);
  }
});

module.exports = { test, expect: base.expect };
