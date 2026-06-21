const { setWorldConstructor } = require("@cucumber/cucumber");
const { env } = require("../config/environment");
const testData = require("../utils/testDataLoader");

class CustomWorld {
  constructor({ attach, parameters }) {
    this.attach = attach;
    this.parameters = parameters;

    // Environment & test data
    this.env = env;
    this.authData = testData.auth();
    this.usersData = testData.users();
    this.productsData = testData.products();

    // UI runtime
    this.browser = null;
    this.context = null;
    this.page = null;
    this.loginPage = null;
    this.dashboardPage = null;
    this.usersPage = null;
    this.productsPage = null;

    // API runtime
    this.apiRequest = null;
    this.authApi = null;
    this.usersApi = null;
    this.productsApi = null;
    this.authToken = null;

    // Scenario state (shared between steps)
    this.authSession = null;
    this.lastError = null;
    this.lastApiResult = null;
    this.createdUser = null;
    this.createdUsers = [];
    this.updatedUser = null;
    this.productList = null;
    this.selectedProductIds = null;
    this.uiUserPayload = null;
  }

  resetScenarioState() {
    this.authSession = null;
    this.lastError = null;
    this.lastApiResult = null;
    this.createdUser = null;
    this.createdUsers = [];
    this.updatedUser = null;
    this.productList = null;
    this.selectedProductIds = null;
    this.uiUserPayload = null;
  }
}

setWorldConstructor(CustomWorld);
