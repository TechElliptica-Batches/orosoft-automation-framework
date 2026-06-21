import { Given, When, Then } from "@cucumber/cucumber";
import { buildUser } from "../../utils/testDataLoader";
import { expectVisible } from "../../support/assertions";
import { CustomWorld } from "../../support/world";

Given("I am logged in to the application", async function (this: CustomWorld) {
  await this.page!.goto("/");
  const onLogin = await this.page!.getByTestId("login-form").isVisible().catch(() => false);

  if (onLogin) {
    await this.loginPage!.login(this.authData.validAdmin.email, this.authData.validAdmin.password);
  }

  await this.dashboardPage!.expectLoaded();
});

When("I navigate to the users page", async function (this: CustomWorld) {
  await this.usersPage!.goto();
});

When("I create a new user through the UI form", async function (this: CustomWorld) {
  this.uiUserPayload = buildUser({ firstName: "Cucumber", lastName: "Tester" });
  await this.usersPage!.createUser(this.uiUserPayload);
});

When("I click the users navigation link", async function (this: CustomWorld) {
  await this.page!.getByTestId("nav-users").click();
});

Then("I should see the users table", async function (this: CustomWorld) {
  await this.usersPage!.expectTableLoaded();
});

Then("the users total count should be visible", async function (this: CustomWorld) {
  await expectVisible(this.usersPage!.totalLabel);
});

Then("I should see a success toast", async function (this: CustomWorld) {
  await expectVisible(this.page!.getByTestId("toast-success"));
});

Then("the new user should appear in the users table", async function (this: CustomWorld) {
  await this.usersPage!.search(this.uiUserPayload!.email);
  await expectVisible(this.page!.getByText(this.uiUserPayload!.email));
});
