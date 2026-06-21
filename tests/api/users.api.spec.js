const { test, expect } = require("../../fixtures/testFixtures");
const { AuthenticationException, ApiException } = require("../../exceptions/customExceptions");
const { buildUser } = require("../../utils/testDataLoader");

test.describe("Users API", () => {
  test("GET /users requires authentication", async ({ usersApi }) => {
    await expect(usersApi.listUsers()).rejects.toBeInstanceOf(AuthenticationException);
  });

  test("GET /users returns paginated list", async ({ authenticatedUsersApi, usersData }) => {
    const result = await authenticatedUsersApi.listUsers(usersData.listQueryDefaults);

    expect(result.items).toBeInstanceOf(Array);
    expect(result.page).toBeGreaterThanOrEqual(1);
    expect(result.pageSize).toBeGreaterThan(0);
    expect(result.total).toBeGreaterThanOrEqual(0);
  });

  test("POST /users creates a new user", async ({ authenticatedUsersApi }) => {
    const payload = buildUser();
    const created = await authenticatedUsersApi.createUser(payload);

    expect(created.id).toBeTruthy();
    expect(created.email).toBe(payload.email);
    expect(created.firstName).toBe(payload.firstName);
    expect(created.role).toBe(payload.role);

    await authenticatedUsersApi.deleteUser(created.id);
  });

  test("GET /users/:id returns user details", async ({ authenticatedUsersApi }) => {
    const created = await authenticatedUsersApi.createUser(buildUser());
    const fetched = await authenticatedUsersApi.getUser(created.id);

    expect(fetched.id).toBe(created.id);
    expect(fetched.email).toBe(created.email);

    await authenticatedUsersApi.deleteUser(created.id);
  });

  test("PUT /users/:id updates user fields", async ({ authenticatedUsersApi, usersData }) => {
    const created = await authenticatedUsersApi.createUser(buildUser());
    const updated = await authenticatedUsersApi.updateUser(created.id, usersData.updatedUser);

    expect(updated.lastName).toBe(usersData.updatedUser.lastName);
    expect(updated.role).toBe(usersData.updatedUser.role);
    expect(updated.status).toBe(usersData.updatedUser.status);

    await authenticatedUsersApi.deleteUser(created.id);
  });

  test("DELETE /users/:id removes user", async ({ authenticatedUsersApi }) => {
    const created = await authenticatedUsersApi.createUser(buildUser());
    const result = await authenticatedUsersApi.deleteUser(created.id);
    expect(result.ok).toBe(true);

    await expect(authenticatedUsersApi.getUser(created.id)).rejects.toBeInstanceOf(ApiException);
  });

  test("POST /users/bulk-delete removes multiple users", async ({ authenticatedUsersApi }) => {
    const first = await authenticatedUsersApi.createUser(buildUser({ firstName: "Bulk" }));
    const second = await authenticatedUsersApi.createUser(buildUser({ firstName: "Delete" }));

    const result = await authenticatedUsersApi.bulkDelete([first.id, second.id]);
    expect(result.removedCount).toBe(2);
  });
});
