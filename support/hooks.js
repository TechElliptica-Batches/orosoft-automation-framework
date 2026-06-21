const {
  Before,
  After,
  setDefaultTimeout
} = require("@cucumber/cucumber");
const { chromium, request } = require("@playwright/test");
const { env } = require("../config/environment");
const { AuthApiClient } = require("../api/clients/authApiClient");
const { UsersApiClient } = require("../api/clients/usersApiClient");
const { ProductsApiClient } = require("../api/clients/productsApiClient");
const { LoginPage } = require("../pages/LoginPage");
const { DashboardPage } = require("../pages/DashboardPage");
const { UsersPage } = require("../pages/UsersPage");
const { ProductsPage } = require("../pages/ProductsPage");

setDefaultTimeout(Number(process.env.DEFAULT_TIMEOUT || 30000));

Before({ tags: "@ui" }, async function () {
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

Before({ tags: "@api" }, async function () {
  this.apiRequest = await request.newContext();
  this.authApi = new AuthApiClient(this.apiRequest, env.usersApiBaseUrl);
  this.usersApi = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl);
  this.productsApi = new ProductsApiClient(this.apiRequest, env.productsApiBaseUrl);
});

Before(function () {
  this.resetScenarioState();
});

After({ tags: "@ui" }, async function () {
  if (this.context) await this.context.close();
  if (this.browser) await this.browser.close();
  this.browser = null;
  this.context = null;
  this.page = null;
});

After({ tags: "@api" }, async function () {
  for (const user of this.createdUsers) {
    if (user?.id) {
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

After({ tags: "@reset-selections" }, async function () {
  if (this.authToken && this.apiRequest) {
    try {
      const client = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl, this.authToken);
      await client.setSelectedProducts([]);
    } catch {
      // Best-effort cleanup
    }
  }
});
