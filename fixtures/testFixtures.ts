import { test as base, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { env } from "../config/environment";
import { AuthApiClient } from "../api/clients/authApiClient";
import { UsersApiClient } from "../api/clients/usersApiClient";
import { ProductsApiClient } from "../api/clients/productsApiClient";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { UsersPage } from "../pages/UsersPage";
import { ProductsPage } from "../pages/ProductsPage";
import { testData } from "../utils/testDataLoader";
import type { EnvConfig } from "../types/environment.types";
import type { AuthTestData, ProductsTestData, UsersTestData } from "../types/testData.types";

export type TestFixtures = {
  envConfig: EnvConfig;
  authData: AuthTestData;
  usersData: UsersTestData;
  productsData: ProductsTestData;
  usersApi: UsersApiClient;
  productsApi: ProductsApiClient;
  authApi: AuthApiClient;
  authToken: string;
  authenticatedUsersApi: UsersApiClient;
  authenticatedProductsApi: ProductsApiClient;
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  usersPage: UsersPage;
  productsPage: ProductsPage;
  authenticatedPage: Page;
};

export const test = base.extend<TestFixtures>({
  envConfig: async ({}, use) => {
    await use(env);
  },

  authData: async ({}, use) => {
    await use(testData.auth());
  },

  usersData: async ({}, use) => {
    await use(testData.users());
  },

  productsData: async ({}, use) => {
    await use(testData.products());
  },

  usersApi: async ({ request }, use) => {
    const client = new UsersApiClient(request, env.usersApiBaseUrl);
    await use(client);
  },

  productsApi: async ({ request }, use) => {
    const client = new ProductsApiClient(request, env.productsApiBaseUrl);
    await use(client);
  },

  authApi: async ({ request }, use) => {
    const client = new AuthApiClient(request, env.usersApiBaseUrl);
    await use(client);
  },

  authToken: async ({ authApi, authData }, use) => {
    const session = await authApi.login(authData.validAdmin);
    await use(session.token);
  },

  authenticatedUsersApi: async ({ request, authToken }, use) => {
    const client = new UsersApiClient(request, env.usersApiBaseUrl, authToken);
    await use(client);
  },

  authenticatedProductsApi: async ({ request, authToken }, use) => {
    const client = new ProductsApiClient(request, env.productsApiBaseUrl, authToken);
    await use(client);
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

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

export { expect };
