const { Then } = require("@cucumber/cucumber");
const { expectInstanceOf } = require("../../support/assertions");
const { AuthenticationException } = require("../../exceptions/customExceptions");

Then("the API should return an authentication error", function () {
  expectInstanceOf(this.lastError, AuthenticationException);
});
