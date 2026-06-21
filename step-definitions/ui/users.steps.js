const { Given, When, Then } = require("@cucumber/cucumber");
const { buildUser } = require("../../utils/testDataLoader");
const { expectVisible } = require("../../support/assertions");

Given("I am logged in to the application", async function () {
  await this.page.goto("/");
  const onLogin = await this.page.getByTestId("login-form").isVisible().catch(() => false);

  if (onLogin) {
    await this.loginPage.login(this.authData.validAdmin.email, this.authData.validAdmin.password);
  }

  await this.dashboardPage.expectLoaded();
});

When("I navigate to the users page", async function () {
  await this.usersPage.goto();
});

When("I create a new user through the UI form", async function () {
  this.uiUserPayload = buildUser({ firstName: "Cucumber", lastName: "Tester" });
  await this.usersPage.createUser(this.uiUserPayload);
});

When("I click the users navigation link", async function () {
  await this.page.getByTestId("nav-users").click();
});

Then("I should see the users table", async function () {
  await this.usersPage.expectTableLoaded();
});

Then("the users total count should be visible", async function () {
  await expectVisible(this.usersPage.totalLabel);
});

Then("I should see a success toast", async function () {
  await expectVisible(this.page.getByTestId("toast-success"));
});

Then("the new user should appear in the users table", async function () {
  await this.usersPage.search(this.uiUserPayload.email);
  await expectVisible(this.page.getByText(this.uiUserPayload.email));
});
