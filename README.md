# Orosoft Automation Framework

Playwright (JavaScript) test framework for the **api-practice** app — UI tests against the React frontend and API tests against the Users + Products backends.

**Target app:** `/Users/vaibhavsingh/Desktop/teche-apps/api-practice`

## Prerequisites

1. Start the api-practice stack (from that repo root):

```bash
npm run backend:users    # port 4000
npm run backend:products # port 4001
npm run frontend         # port 5173
```

2. Node.js **v20+** recommended.

## Setup

```bash
cd /Users/vaibhavsingh/Desktop/teche-apps/orosoft-automation-framework
npm install
cp .env.example .env
npx playwright install
```

## Project structure

```plaintext
config/           # Environment loader
exceptions/       # Custom exception classes
test-data/        # JSON test data (auth, users, products)
fixtures/         # Playwright custom fixtures
api/
  clients/        # REST API clients (Users + Products + Auth)
  helpers/        # API assertion helpers
pages/            # Page Object Model (UI)
tests/
  api/            # API test specs
  ui/             # UI test specs
utils/            # Test data loader utilities
```

## Run tests

```bash
npm test              # all tests (UI + API)
npm run test:ui       # UI only
npm run test:api      # API only
npm run test:headed   # visible browser
npm run test:debug    # Playwright inspector
npm run report        # open HTML report
```

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Default | Description |
|----------|---------|-------------|
| `FRONTEND_BASE_URL` | `http://localhost:5173` | React app URL |
| `USERS_API_BASE_URL` | `http://localhost:4000/api` | Users API base |
| `PRODUCTS_API_BASE_URL` | `http://localhost:4001/api` | Products API base |
| `ADMIN_EMAIL` | `admin@acme.test` | Login email |
| `ADMIN_PASSWORD` | `admin123` | Login password |
| `HEADLESS` | `true` | Browser headless mode |
| `DEFAULT_TIMEOUT` | `15000` | UI timeout (ms) |
| `API_TIMEOUT` | `30000` | API timeout (ms) |

## Fixtures

Import from `fixtures/testFixtures.js` instead of `@playwright/test`:

- `envConfig` — resolved environment
- `authData`, `usersData`, `productsData` — JSON test data
- `authApi`, `usersApi`, `productsApi` — unauthenticated API clients
- `authToken` — JWT from admin login
- `authenticatedUsersApi`, `authenticatedProductsApi` — authenticated clients
- `loginPage`, `dashboardPage`, `usersPage`, `productsPage` — page objects
- `authenticatedPage` — browser page logged in as admin

## Custom exceptions

Located in `exceptions/customExceptions.js`:

- `ConfigurationException` — missing/invalid env config
- `TestDataException` — test data load/parse errors
- `ApiException` — generic API failure
- `AuthenticationException` — 401 responses
- `ValidationException` — validation errors
- `NotFoundException` — 404 responses
- `UiActionException` — UI interaction failures

## Example usage

```javascript
const { test, expect } = require("../../fixtures/testFixtures");
const { buildUser } = require("../../utils/testDataLoader");

test("create user via API", async ({ authenticatedUsersApi }) => {
  const user = await authenticatedUsersApi.createUser(buildUser());
  expect(user.id).toBeTruthy();
});
```
