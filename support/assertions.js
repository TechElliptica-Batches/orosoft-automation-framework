const { expect } = require("@playwright/test");
const { AuthenticationException, ApiException } = require("../exceptions/customExceptions");
const { assertErrorCode } = require("../api/helpers/apiResponseHelper");

function expectTruthy(value, message) {
  expect(value, message).toBeTruthy();
}

function expectEqual(actual, expected, message) {
  expect(actual, message).toBe(expected);
}

function expectInstanceOf(value, type) {
  expect(value).toBeInstanceOf(type);
}

function expectArray(value) {
  expect(Array.isArray(value)).toBe(true);
}

function expectGreaterThanOrEqual(actual, expected) {
  expect(actual).toBeGreaterThanOrEqual(expected);
}

function expectGreaterThan(actual, expected) {
  expect(actual).toBeGreaterThan(expected);
}

function expectVisible(locator) {
  return expect(locator).toBeVisible();
}

function expectAuthenticationError(error, code) {
  expectInstanceOf(error, AuthenticationException);
  assertErrorCode(error, code);
}

function expectApiError(error) {
  expectInstanceOf(error, ApiException);
}

module.exports = {
  expectTruthy,
  expectEqual,
  expectInstanceOf,
  expectArray,
  expectGreaterThanOrEqual,
  expectGreaterThan,
  expectVisible,
  expectAuthenticationError,
  expectApiError,
  playwrightExpect: expect
};
