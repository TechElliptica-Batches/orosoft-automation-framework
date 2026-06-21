import { Then } from "@cucumber/cucumber";
import { expectInstanceOf } from "../../support/assertions";
import { AuthenticationException } from "../../exceptions/customExceptions";
import { CustomWorld } from "../../support/world";

Then("the API should return an authentication error", function (this: CustomWorld) {
  expectInstanceOf(this.lastError, AuthenticationException);
});
