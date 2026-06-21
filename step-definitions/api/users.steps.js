const { Given, When, Then } = require("@cucumber/cucumber");
const { buildUser } = require("../../utils/testDataLoader");
const {
  expectArray,
  expectGreaterThanOrEqual,
  expectGreaterThan,
  expectTruthy,
  expectEqual,
  expectInstanceOf,
  expectAuthenticationError,
  expectApiError
} = require("../../support/assertions");
const { ApiException } = require("../../exceptions/customExceptions");

When("I request the users list without authentication", async function () {
  try {
    await this.usersApi.listUsers();
    throw new Error("Expected unauthenticated request to fail");
  } catch (error) {
    this.lastError = error;
  }
});

When("I request the users list with default pagination", async function () {
  this.lastApiResult = await this.usersApi.listUsers(this.usersData.listQueryDefaults);
});

When("I create a new user via API with generated data", async function () {
  const payload = buildUser();
  this.createdUser = await this.usersApi.createUser(payload);
  this.createdUsers.push(this.createdUser);
});

Given("a user exists via API", async function () {
  this.createdUser = await this.usersApi.createUser(buildUser());
  this.createdUsers.push(this.createdUser);
});

Given("multiple users exist via API", async function () {
  const first = await this.usersApi.createUser(buildUser({ firstName: "Bulk" }));
  const second = await this.usersApi.createUser(buildUser({ firstName: "Delete" }));
  this.createdUsers.push(first, second);
});

When("I fetch that user by id via API", async function () {
  this.lastApiResult = await this.usersApi.getUser(this.createdUser.id);
});

When("I update that user via API with test update data", async function () {
  this.updatedUser = await this.usersApi.updateUser(this.createdUser.id, this.usersData.updatedUser);
});

When("I delete that user via API", async function () {
  this.lastApiResult = await this.usersApi.deleteUser(this.createdUser.id);
  this.createdUsers = this.createdUsers.filter((u) => u.id !== this.createdUser.id);
});

When("I bulk delete those users via API", async function () {
  const ids = this.createdUsers.map((u) => u.id);
  this.lastApiResult = await this.usersApi.bulkDelete(ids);
  this.createdUsers = [];
});

Then("the users list should be paginated", function () {
  expectArray(this.lastApiResult.items);
  expectGreaterThanOrEqual(this.lastApiResult.page, 1);
  expectGreaterThan(this.lastApiResult.pageSize, 0);
  expectGreaterThanOrEqual(this.lastApiResult.total, 0);
});

Then("the created user should have valid details", function () {
  expectTruthy(this.createdUser.id);
  expectTruthy(this.createdUser.email);
  expectTruthy(this.createdUser.firstName);
  expectTruthy(this.createdUser.role);
});

Then("the fetched user should match the created user", function () {
  expectEqual(this.lastApiResult.id, this.createdUser.id);
  expectEqual(this.lastApiResult.email, this.createdUser.email);
});

Then("the updated user should reflect the changes", function () {
  expectEqual(this.updatedUser.lastName, this.usersData.updatedUser.lastName);
  expectEqual(this.updatedUser.role, this.usersData.updatedUser.role);
  expectEqual(this.updatedUser.status, this.usersData.updatedUser.status);
});

Then("the delete response should be successful", function () {
  expectEqual(this.lastApiResult.ok, true);
});

Then("fetching that user should fail", async function () {
  try {
    await this.usersApi.getUser(this.createdUser.id);
    throw new Error("Expected get user to fail after delete");
  } catch (error) {
    expectInstanceOf(error, ApiException);
  }
});

Then("the bulk delete count should be {int}", function (count) {
  expectEqual(this.lastApiResult.removedCount, count);
});
