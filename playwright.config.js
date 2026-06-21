// @ts-check
const { defineConfig, devices } = require("@playwright/test");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const frontendBaseUrl = process.env.FRONTEND_BASE_URL || "http://localhost:5173";

/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  timeout: Number(process.env.DEFAULT_TIMEOUT || 15000),
  expect: { timeout: 10000 },
  use: {
    baseURL: frontendBaseUrl,
    headless: process.env.HEADLESS !== "false",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    actionTimeout: Number(process.env.DEFAULT_TIMEOUT || 15000),
    navigationTimeout: Number(process.env.DEFAULT_TIMEOUT || 15000),
    launchOptions: {
      slowMo: Number(process.env.SLOW_MO || 0)
    }
  },
  projects: [
    {
      name: "chromium",
      testIgnore: /.*\.api\.spec\.js/,
      use: { ...devices["Desktop Chrome"] }
    },
    {
      name: "firefox",
      testIgnore: /.*\.api\.spec\.js/,
      use: { ...devices["Desktop Firefox"] }
    },
    {
      name: "webkit",
      testIgnore: /.*\.api\.spec\.js/,
      use: { ...devices["Desktop Safari"] }
    },
    {
      name: "api",
      testMatch: /.*\.api\.spec\.js/,
      use: {
        baseURL: process.env.USERS_API_BASE_URL || "http://localhost:4000/api"
      }
    }
  ]
});
