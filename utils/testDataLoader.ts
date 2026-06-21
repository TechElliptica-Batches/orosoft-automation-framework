import fs from "fs";
import path from "path";
import type { UserPayload } from "../types/api.types";
import type { AuthTestData, ProductsTestData, UsersTestData } from "../types/testData.types";
import { TestDataException } from "../exceptions/customExceptions";

const TEST_DATA_DIR = path.resolve(__dirname, "../test-data");

export function loadJson<T>(relativePath: string): T {
  const filePath = path.join(TEST_DATA_DIR, relativePath);
  if (!fs.existsSync(filePath)) {
    throw new TestDataException(`Test data file not found: ${relativePath}`, {
      context: { filePath }
    });
  }

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch (error) {
    throw new TestDataException(`Failed to parse test data: ${relativePath}`, {
      cause: error,
      context: { filePath }
    });
  }
}

export function uniqueEmail(prefix = "user"): string {
  const stamp = Date.now();
  return `${prefix}.${stamp}@automation.test`;
}

export function buildUser(overrides: Partial<UserPayload> = {}): UserPayload {
  return {
    firstName: "Auto",
    lastName: "User",
    email: uniqueEmail("auto"),
    phone: "+1-555-0100",
    role: "Engineer",
    status: "Active",
    ...overrides
  };
}

export const testData = {
  auth: (): AuthTestData => loadJson<AuthTestData>("auth.json"),
  users: (): UsersTestData => loadJson<UsersTestData>("users.json"),
  products: (): ProductsTestData => loadJson<ProductsTestData>("products.json")
};
