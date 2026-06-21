const { Given, When, Then } = require("@cucumber/cucumber");
const { env } = require("../../config/environment");
const { UsersApiClient } = require("../../api/clients/usersApiClient");
const { ProductsApiClient } = require("../../api/clients/productsApiClient");
const {
  expectTruthy,
  expectEqual,
  expectAuthenticationError
} = require("../../support/assertions");

When("I login via API with valid admin credentials", async function () {
  this.authSession = await this.authApi.login(this.authData.validAdmin);
});

When("I login via API with invalid credentials", async function () {
  try {
    await this.authApi.login(this.authData.invalidCredentials);
    throw new Error("Expected login to fail");
  } catch (error) {
    this.lastError = error;
  }
});

Given("I am authenticated via API", async function () {
  this.authSession = await this.authApi.login(this.authData.validAdmin);
  this.authToken = this.authSession.token;
  this.usersApi = new UsersApiClient(this.apiRequest, env.usersApiBaseUrl, this.authToken);
  this.productsApi = new ProductsApiClient(this.apiRequest, env.productsApiBaseUrl, this.authToken);
});

When("I logout via API", async function () {
  this.authApi.setToken(this.authToken);
  this.lastApiResult = await this.authApi.logout();
});

Then("the API response should contain a bearer token", function () {
  expectTruthy(this.authSession?.token, "Expected auth token");
  expectEqual(this.authSession.tokenType, "Bearer");
});

Then("the authenticated user email should match admin credentials", function () {
  expectEqual(this.authSession.user.email, this.authData.validAdmin.email);
});

Then("the authenticated user role should be {string}", function (role) {
  expectEqual(this.authSession.user.role, role);
});

Then("the API should return authentication error {string}", function (code) {
  expectAuthenticationError(this.lastError, code);
});

Then("the logout response should be successful", function () {
  expectEqual(this.lastApiResult.ok, true);
});
