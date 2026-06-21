import { Given, When, Then } from "@cucumber/cucumber";
import { buildUser } from "../../utils/testDataLoader";
import {
  expectArray,
  expectGreaterThanOrEqual,
  expectGreaterThan,
  expectTruthy,
  expectEqual,
  expectInstanceOf
} from "../../support/assertions";
import { ApiException } from "../../exceptions/customExceptions";
import { CustomWorld } from "../../support/world";
import type {
  BulkDeleteResponse,
  OkResponse,
  PaginatedUsers,
  User
} from "../../types/api.types";

When("I request the users list without authentication", async function (this: CustomWorld) {
  try {
    await this.usersApi!.listUsers();
    throw new Error("Expected unauthenticated request to fail");
  } catch (error) {
    this.lastError = error;
  }
});

When("I request the users list with default pagination", async function (this: CustomWorld) {
  this.lastApiResult = await this.usersApi!.listUsers(this.usersData.listQueryDefaults);
});

When("I create a new user via API with generated data", async function (this: CustomWorld) {
  const payload = buildUser();
  this.createdUser = await this.usersApi!.createUser(payload);
  this.createdUsers.push(this.createdUser);
});

Given("a user exists via API", async function (this: CustomWorld) {
  this.createdUser = await this.usersApi!.createUser(buildUser());
  this.createdUsers.push(this.createdUser);
});

Given("multiple users exist via API", async function (this: CustomWorld) {
  const first = await this.usersApi!.createUser(buildUser({ firstName: "Bulk" }));
  const second = await this.usersApi!.createUser(buildUser({ firstName: "Delete" }));
  this.createdUsers.push(first, second);
});

When("I fetch that user by id via API", async function (this: CustomWorld) {
  this.lastApiResult = await this.usersApi!.getUser(this.createdUser!.id);
});

When("I update that user via API with test update data", async function (this: CustomWorld) {
  this.updatedUser = await this.usersApi!.updateUser(this.createdUser!.id, this.usersData.updatedUser);
});

When("I delete that user via API", async function (this: CustomWorld) {
  this.lastApiResult = await this.usersApi!.deleteUser(this.createdUser!.id);
  this.createdUsers = this.createdUsers.filter((u) => u.id !== this.createdUser!.id);
});

When("I bulk delete those users via API", async function (this: CustomWorld) {
  const ids = this.createdUsers.map((u) => u.id);
  this.lastApiResult = await this.usersApi!.bulkDelete(ids);
  this.createdUsers = [];
});

Then("the users list should be paginated", function (this: CustomWorld) {
  const result = this.lastApiResult as PaginatedUsers;
  expectArray(result.items);
  expectGreaterThanOrEqual(result.page, 1);
  expectGreaterThan(result.pageSize, 0);
  expectGreaterThanOrEqual(result.total, 0);
});

Then("the created user should have valid details", function (this: CustomWorld) {
  expectTruthy(this.createdUser!.id);
  expectTruthy(this.createdUser!.email);
  expectTruthy(this.createdUser!.firstName);
  expectTruthy(this.createdUser!.role);
});

Then("the fetched user should match the created user", function (this: CustomWorld) {
  const fetched = this.lastApiResult as User;
  expectEqual(fetched.id, this.createdUser!.id);
  expectEqual(fetched.email, this.createdUser!.email);
});

Then("the updated user should reflect the changes", function (this: CustomWorld) {
  expectEqual(this.updatedUser!.lastName, this.usersData.updatedUser.lastName);
  expectEqual(this.updatedUser!.role, this.usersData.updatedUser.role);
  expectEqual(this.updatedUser!.status, this.usersData.updatedUser.status);
});

Then("the delete response should be successful", function (this: CustomWorld) {
  expectEqual((this.lastApiResult as OkResponse).ok, true);
});

Then("fetching that user should fail", async function (this: CustomWorld) {
  try {
    await this.usersApi!.getUser(this.createdUser!.id);
    throw new Error("Expected get user to fail after delete");
  } catch (error) {
    expectInstanceOf(error, ApiException);
  }
});

Then("the bulk delete count should be {int}", function (this: CustomWorld, count: number) {
  expectEqual((this.lastApiResult as BulkDeleteResponse).removedCount, count);
});
