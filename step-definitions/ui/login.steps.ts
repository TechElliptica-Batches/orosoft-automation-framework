import { Given, When, Then } from "@cucumber/cucumber";
import { expectVisible } from "../../support/assertions";
import { CustomWorld } from "../../support/world";

Given("I open the login page", async function (this: CustomWorld) {
  await this.loginPage!.goto();
});

When("I sign in with valid admin credentials", async function (this: CustomWorld) {
  await this.loginPage!.login(this.authData.validAdmin.email, this.authData.validAdmin.password);
});

When("I sign in with invalid credentials", async function (this: CustomWorld) {
  await this.loginPage!.login(
    this.authData.invalidCredentials.email,
    this.authData.invalidCredentials.password
  );
});

Then("I should see the login form", async function (this: CustomWorld) {
  await this.loginPage!.expectOnLoginPage();
});

Then("the sign in button should be visible", async function (this: CustomWorld) {
  await expectVisible(this.page!.getByTestId("login-submit"));
});

Then("I should land on the dashboard", async function (this: CustomWorld) {
  await this.dashboardPage!.expectLoaded();
});

Then("the dashboard navigation should be visible", async function (this: CustomWorld) {
  await expectVisible(this.page!.getByTestId("nav-dashboard"));
});

Then("I should see a login error toast", async function (this: CustomWorld) {
  await expectVisible(this.page!.getByTestId("toast-error"));
});

Then("I should remain on the login page", async function (this: CustomWorld) {
  await this.loginPage!.expectOnLoginPage();
});
