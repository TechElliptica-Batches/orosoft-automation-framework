const { test, expect } = require("../../fixtures/testFixtures");
const { AuthenticationException } = require("../../exceptions/customExceptions");
const { assertErrorCode } = require("../../api/helpers/apiResponseHelper");

test.describe("Auth API", () => {
  test("POST /auth/login returns token for valid admin credentials", async ({ authApi, authData }) => {
    const session = await authApi.login(authData.validAdmin);

    expect(session.token).toBeTruthy();
    expect(session.tokenType).toBe("Bearer");
    expect(session.user.email).toBe(authData.validAdmin.email);
    expect(session.user.role).toBe("Admin");
  });

  test("POST /auth/login returns 401 for invalid credentials", async ({ authApi, authData }) => {
    try {
      await authApi.login(authData.invalidCredentials);
      throw new Error("Expected login to fail");
    } catch (error) {
      expect(error).toBeInstanceOf(AuthenticationException);
      assertErrorCode(error, "INVALID_CREDENTIALS");
    }
  });

  test("POST /auth/logout succeeds with valid token", async ({ authApi, authToken }) => {
    authApi.setToken(authToken);
    const result = await authApi.logout();
    expect(result.ok).toBe(true);
  });
});
