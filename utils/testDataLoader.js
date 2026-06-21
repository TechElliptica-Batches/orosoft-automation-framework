const fs = require("fs");
const path = require("path");
const { TestDataException } = require("../exceptions/customExceptions");

const TEST_DATA_DIR = path.resolve(__dirname, "../test-data");

function loadJson(relativePath) {
  const filePath = path.join(TEST_DATA_DIR, relativePath);
  if (!fs.existsSync(filePath)) {
    throw new TestDataException(`Test data file not found: ${relativePath}`, {
      context: { filePath }
    });
  }

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    throw new TestDataException(`Failed to parse test data: ${relativePath}`, {
      cause: error,
      context: { filePath }
    });
  }
}

function uniqueEmail(prefix = "user") {
  const stamp = Date.now();
  return `${prefix}.${stamp}@automation.test`;
}

function buildUser(overrides = {}) {
  const stamp = Date.now();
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

module.exports = {
  loadJson,
  uniqueEmail,
  buildUser,
  auth: () => loadJson("auth.json"),
  users: () => loadJson("users.json"),
  products: () => loadJson("products.json")
};
