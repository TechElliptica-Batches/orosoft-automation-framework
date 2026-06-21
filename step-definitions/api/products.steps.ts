import { Given, When, Then } from "@cucumber/cucumber";
import {
  expectArray,
  expectGreaterThanOrEqual,
  expectGreaterThan,
  expectEqual
} from "../../support/assertions";
import { CustomWorld } from "../../support/world";
import type { PaginatedProducts, Product, SelectedProducts } from "../../types/api.types";

When("I request the products list without authentication", async function (this: CustomWorld) {
  try {
    await this.productsApi!.listProducts();
    throw new Error("Expected unauthenticated request to fail");
  } catch (error) {
    this.lastError = error;
  }
});

When("I request the products list with default pagination", async function (this: CustomWorld) {
  this.productList = await this.productsApi!.listProducts(this.productsData.listQueryDefaults);
});

Given("products are available via API", async function (this: CustomWorld) {
  this.productList = await this.productsApi!.listProducts({ page: 1, pageSize: 2 });
  if (this.productList.items.length === 0) {
    return "skipped";
  }
});

When("I fetch the first product by id via API", async function (this: CustomWorld) {
  this.fetchedProductListItem = this.productList!.items[0];
  this.fetchedProduct = await this.productsApi!.getProduct(this.fetchedProductListItem.id);
  this.lastApiResult = this.fetchedProduct;
});

When("I request my selected products via API", async function (this: CustomWorld) {
  this.lastApiResult = await this.usersApi!.getSelectedProducts();
});

When("I save the first two products as selected via API", async function (this: CustomWorld) {
  this.selectedProductIds = this.productList!.items.map((p) => p.id);
  this.lastApiResult = await this.usersApi!.setSelectedProducts(this.selectedProductIds);
});

Then("the products list should be paginated", function (this: CustomWorld) {
  expectArray(this.productList!.items);
  expectGreaterThanOrEqual(this.productList!.total, 0);
  expectGreaterThan(this.productList!.pageSize, 0);
});

Then("the fetched product should match the list item", function (this: CustomWorld) {
  const fetched = this.fetchedProduct as Product;
  expectEqual(fetched.id, this.fetchedProductListItem!.id);
  expectEqual(fetched.name, this.fetchedProductListItem!.name);
});

Then("the selected products should include a productIds array", function (this: CustomWorld) {
  expectArray((this.lastApiResult as SelectedProducts).productIds);
});

Then("the saved selection should match the chosen product ids", function (this: CustomWorld) {
  expectEqual((this.lastApiResult as SelectedProducts).productIds, this.selectedProductIds);
});
