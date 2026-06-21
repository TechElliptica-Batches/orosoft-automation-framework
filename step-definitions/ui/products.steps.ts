import { When, Then } from "@cucumber/cucumber";
import { expectVisible } from "../../support/assertions";
import { CustomWorld } from "../../support/world";

When("I navigate to the products page", async function (this: CustomWorld) {
  await this.productsPage!.goto();
});

When("I click the products navigation link", async function (this: CustomWorld) {
  await this.page!.getByTestId("nav-products").click();
});

Then("I should see the products grid", async function (this: CustomWorld) {
  await this.productsPage!.expectLoaded();
});

Then("the products total count should be visible", async function (this: CustomWorld) {
  await expectVisible(this.productsPage!.totalLabel);
});
