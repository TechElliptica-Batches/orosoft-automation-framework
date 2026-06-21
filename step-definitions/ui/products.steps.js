const { When, Then } = require("@cucumber/cucumber");
const { expectVisible } = require("../../support/assertions");

When("I navigate to the products page", async function () {
  await this.productsPage.goto();
});

When("I click the products navigation link", async function () {
  await this.page.getByTestId("nav-products").click();
});

Then("I should see the products grid", async function () {
  await this.productsPage.expectLoaded();
});

Then("the products total count should be visible", async function () {
  await expectVisible(this.productsPage.totalLabel);
});
