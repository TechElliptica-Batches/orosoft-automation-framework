import { expect, type Locator } from "@playwright/test";
import { AuthenticationException, ApiException } from "../exceptions/customExceptions";
import { assertErrorCode } from "../api/helpers/apiResponseHelper";

export function expectTruthy(value: unknown, message?: string): void {
  expect(value, message).toBeTruthy();
}

export function expectEqual<T>(actual: T, expected: T, message?: string): void {
  expect(actual, message).toBe(expected);
}

export function expectInstanceOf(value: unknown, type: new (...args: never[]) => unknown): void {
  expect(value).toBeInstanceOf(type);
}

export function expectArray(value: unknown): void {
  expect(Array.isArray(value)).toBe(true);
}

export function expectGreaterThanOrEqual(actual: number, expected: number): void {
  expect(actual).toBeGreaterThanOrEqual(expected);
}

export function expectGreaterThan(actual: number, expected: number): void {
  expect(actual).toBeGreaterThan(expected);
}

export function expectVisible(locator: Locator): Promise<void> {
  return expect(locator).toBeVisible();
}

export function expectAuthenticationError(error: unknown, code: string): void {
  expectInstanceOf(error, AuthenticationException);
  assertErrorCode(error, code);
}

export function expectApiError(error: unknown): void {
  expectInstanceOf(error, ApiException);
}

export { expect as playwrightExpect };
