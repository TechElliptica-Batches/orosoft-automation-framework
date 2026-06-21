import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, request } from "@playwright/test";
import { AuthApiClient } from "../api/clients/authApiClient";
import { UsersApiClient } from "../api/clients/usersApiClient";
import { ProductsApiClient } from "../api/clients/productsApiClient";
import { env } from "../config/environment";
import { DashboardPage } from "../pages/DashboardPage";
import { LoginPage } from "../pages/LoginPage";
import { ProductsPage } from "../pages/ProductsPage";
import { UsersPage } from "../pages/UsersPage";
import { CustomWorld } from "./world";

setDefaultTimeout(Number(process.env.DEFAULT_TIMEOUT || 30000));

Before({ tags: "@ui" }, async function (this: CustomWorld) {
  this.browser = await chromium.launch({
    headless: env.headless,
    slowMo: env.slowMo
  });

  this.context = await this.browser.newContext({
    baseURL: env.frontendBaseUrl,
    viewport: { width: 1280, height: 720 }
  });

  this.page = await this.context.newPage();
  this.loginPage = new LoginPage(this.page);
  this.dashboardPage = new DashboardPage(this.page);
  this.usersPage = new UsersPage(this.page);
  this.productsPage = new ProductsPage(this.page);
});

Before({ tags: "@api" }, async function (this: CustomWorld) {
  this.apiRequest = await request.newContext();
  this.authApi = new AuthApiClient(this.apiRequest, env.usersApiBaseUrl);
  this.usersApi = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl);
  this.productsApi = new ProductsApiClient(this.apiRequest, env.productsApiBaseUrl);
});

Before(function (this: CustomWorld) {
  this.resetScenarioState();
});

After({ tags: "@ui" }, async function (this: CustomWorld) {
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
  this.browser = null;
  this.context = null;
  this.page = null;
});

After({ tags: "@api" }, async function (this: CustomWorld) {
  for (const user of this.createdUsers) {
    if (user?.id && this.apiRequest) {
      try {
        const client = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl, this.authToken);
        await client.deleteUser(user.id);
      } catch {
        // Best-effort cleanup
      }
    }
  }

  if (this.apiRequest) await this.apiRequest.dispose();
  this.apiRequest = null;
});

After({ tags: "@reset-selections" }, async function (this: CustomWorld) {
  if (this.authToken && this.apiRequest) {
    try {
      const client = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl, this.authToken);
      await client.setSelectedProducts([]);
    } catch {
      // Best-effort cleanup
    }
  }
});
