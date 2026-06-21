import { Given, When, Then } from "@cucumber/cucumber";
import { env } from "../../config/environment";
import { UsersApiClient } from "../../api/clients/usersApiClient";
import { ProductsApiClient } from "../../api/clients/productsApiClient";
import { expectTruthy, expectEqual, expectAuthenticationError } from "../../support/assertions";
import { CustomWorld } from "../../support/world";
import type { OkResponse } from "../../types/api.types";

When("I login via API with valid admin credentials", async function (this: CustomWorld) {
  this.authSession = await this.authApi!.login(this.authData.validAdmin);
});

When("I login via API with invalid credentials", async function (this: CustomWorld) {
  try {
    await this.authApi!.login(this.authData.invalidCredentials);
    throw new Error("Expected login to fail");
  } catch (error) {
    this.lastError = error;
  }
});

Given("I am authenticated via API", async function (this: CustomWorld) {
  this.authSession = await this.authApi!.login(this.authData.validAdmin);
  this.authToken = this.authSession.token;
  this.usersApi = new UsersApiClient(this.apiRequest!, env.usersApiBaseUrl, this.authToken);
  this.productsApi = new ProductsApiClient(this.apiRequest!, env.productsApiBaseUrl, this.authToken);
});

When("I logout via API", async function (this: CustomWorld) {
  this.authApi!.setToken(this.authToken!);
  this.lastApiResult = await this.authApi!.logout();
});

Then("the API response should contain a bearer token", function (this: CustomWorld) {
  expectTruthy(this.authSession?.token, "Expected auth token");
  expectEqual(this.authSession!.tokenType, "Bearer");
});

Then("the authenticated user email should match admin credentials", function (this: CustomWorld) {
  expectEqual(this.authSession!.user.email, this.authData.validAdmin.email);
});

Then("the authenticated user role should be {string}", function (this: CustomWorld, role: string) {
  expectEqual(this.authSession!.user.role, role);
});

Then("the API should return authentication error {string}", function (this: CustomWorld, code: string) {
  expectAuthenticationError(this.lastError, code);
});

Then("the logout response should be successful", function (this: CustomWorld) {
  expectEqual((this.lastApiResult as OkResponse).ok, true);
});
