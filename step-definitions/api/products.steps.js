const { Given, When, Then } = require("@cucumber/cucumber");
const {
  expectArray,
  expectGreaterThanOrEqual,
  expectGreaterThan,
  expectEqual,
  expectInstanceOf
} = require("../../support/assertions");
const { AuthenticationException } = require("../../exceptions/customExceptions");

When("I request the products list without authentication", async function () {
  try {
    await this.productsApi.listProducts();
    throw new Error("Expected unauthenticated request to fail");
  } catch (error) {
    this.lastError = error;
  }
});

When("I request the products list with default pagination", async function () {
  this.productList = await this.productsApi.listProducts(this.productsData.listQueryDefaults);
});

Given("products are available via API", async function () {
  this.productList = await this.productsApi.listProducts({ page: 1, pageSize: 2 });
  if (this.productList.items.length === 0) {
    return "pending";
  }
});

When("I fetch the first product by id via API", async function () {
  const product = this.productList.items[0];
  this.lastApiResult = await this.productsApi.getProduct(product.id);
  this.lastApiResult._listItem = product;
});

When("I request my selected products via API", async function () {
  this.lastApiResult = await this.usersApi.getSelectedProducts();
});

When("I save the first two products as selected via API", async function () {
  this.selectedProductIds = this.productList.items.map((p) => p.id);
  this.lastApiResult = await this.usersApi.setSelectedProducts(this.selectedProductIds);
});

Then("the products list should be paginated", function () {
  expectArray(this.productList.items);
  expectGreaterThanOrEqual(this.productList.total, 0);
  expectGreaterThan(this.productList.pageSize, 0);
});

Then("the fetched product should match the list item", function () {
  const listItem = this.lastApiResult._listItem;
  expectEqual(this.lastApiResult.id, listItem.id);
  expectEqual(this.lastApiResult.name, listItem.name);
});

Then("the selected products should include a productIds array", function () {
  expectArray(this.lastApiResult.productIds);
});

Then("the saved selection should match the chosen product ids", function () {
  expectEqual(this.lastApiResult.productIds, this.selectedProductIds);
});
