# Orosoft Automation Framework

Cucumber-js (**BDD**) + **TypeScript** + Playwright test framework for the **api-practice** app — UI scenarios against the React frontend and API scenarios against the Users + Products backends.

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
npx playwright install chromium
npm run typecheck
npm run test:dry-run
```

## Project structure (BDD + TypeScript)

```plaintext
features/                 # Gherkin feature files
  api/                    # API BDD scenarios
  ui/                     # UI BDD scenarios
step-definitions/         # Typed step implementations (*.ts)
  api/
  ui/
support/                  # World, hooks, assertions
types/                    # Shared TypeScript interfaces
config/                   # Environment loader
exceptions/               # Custom exception classes
test-data/                # JSON test data
api/clients/              # REST API clients
pages/                    # Page Object Model (UI)
utils/                    # Test data helpers
cucumber.js               # Cucumber + ts-node config
tsconfig.json
reports/                  # HTML + JSON reports (generated)
```

## Run tests

```bash
npm test              # all scenarios
npm run test:ui       # UI scenarios (@ui)
npm run test:api      # API scenarios (@api)
npm run test:auth     # auth scenarios only
npm run test:users    # users scenarios only
npm run test:products # products scenarios only
npm run test:headed   # UI in headed browser
npm run test:dry-run  # validate steps without executing
npm run typecheck     # TypeScript compile check
npm run report        # open Cucumber HTML report
```

## Tags

| Tag | Purpose |
|-----|---------|
| `@ui` | Browser-based UI scenarios |
| `@api` | REST API scenarios |
| `@auth` | Authentication flows |
| `@users` | User management flows |
| `@products` | Product catalog flows |
| `@reset-selections` | Clears saved product selections after scenario |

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
| `DEFAULT_TIMEOUT` | `15000` | Step timeout (ms) |
| `API_TIMEOUT` | `30000` | API timeout (ms) |

## BDD layers

| Layer | Location | Role |
|-------|----------|------|
| **Features** | `features/**/*.feature` | Business-readable Gherkin scenarios |
| **Step definitions** | `step-definitions/**/*.ts` | Maps Gherkin steps to Playwright/API actions |
| **World** | `support/world.ts` | Typed shared scenario context |
| **Hooks** | `support/hooks.ts` | Browser/API setup and teardown |
| **Types** | `types/` | API, test data, and env interfaces |
| **Page objects** | `pages/` | UI interaction abstraction |
| **API clients** | `api/clients/` | REST API abstraction |

## Example feature

```gherkin
@ui @login
Feature: Login UI

  Scenario: Successful login with valid credentials
    Given I open the login page
    When I sign in with valid admin credentials
    Then I should land on the dashboard
```

## Example step definition

```typescript
import { When } from "@cucumber/cucumber";
import { CustomWorld } from "../../support/world";

When("I sign in with valid admin credentials", async function (this: CustomWorld) {
  await this.loginPage!.login(this.authData.validAdmin.email, this.authData.validAdmin.password);
});
```

## Custom exceptions

Located in `exceptions/customExceptions.ts`:

- `ConfigurationException` — missing/invalid env config
- `TestDataException` — test data load/parse errors
- `ApiException` — generic API failure
- `AuthenticationException` — 401 responses
- `ValidationException` — validation errors
- `NotFoundException` — 404 responses
- `UiActionException` — UI interaction failures

## Adding new scenarios

1. Write a `.feature` file under `features/ui` or `features/api`
2. Tag it with `@ui` or `@api` (and domain tags like `@users`)
3. Implement steps in `step-definitions/` with `this: CustomWorld` typing
4. Run `npm run typecheck` and `npm run test:dry-run` to verify
