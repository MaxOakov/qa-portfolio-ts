# QA Automation Portfolio (Playwright + TypeScript)

![Tests](https://github.com/MaxOakov/qa-portfolio-ts/actions/workflows/tests.yml/badge.svg)

UI and API tests for two public demo apps: [saucedemo.com](https://www.saucedemo.com) for the UI and [dummyjson.com](https://dummyjson.com) for the API.

The Allure report is live at https://maxoakov.github.io/qa-portfolio-ts/

## What's tested

**UI (saucedemo.com)**
- Login: valid user, locked-out user, wrong/empty credentials, an SQL-injection string, opening a protected page without logging in
- Products: sorting by price and by name, adding and removing items, cart staying filled after a reload
- Checkout: full purchase with a check of the item total, required first name

**API (dummyjson.com)**
- Auth: login returns a token that works for `/auth/me`, wrong password, invalid token
- Products: response fields and types, pagination, 404 for missing ids, search, creating a product

## Tools

- Playwright Test (TypeScript) for both the browser tests and the API requests
- Custom fixtures via `test.extend`, data-driven tests, tags (`@ui`, `@api`, `@smoke`)
- Page Object Model
- Faker (`@faker-js/faker`) for checkout form data
- Allure for reports, with a screenshot attached when a UI test fails
- GitHub Actions: type check + tests on every push and every Monday (in case the demo sites change), 4 workers

## Structure

```
src/pages/          page objects: login, inventory, cart + checkout (CheckoutPage.ts)
src/api/            small client for the dummyjson endpoints
src/data/           users, expected error messages, Faker customer
src/fixtures/       custom Playwright fixtures (loginPage, inventory, api, ...)
tests/ui/           UI tests
tests/api/          API tests
playwright.config.ts  projects (ui / api), base URLs, reporters, screenshot on failure
```

## Running locally

```bash
npm install
npx playwright install chromium

npm test                 # everything
npm run test:smoke       # smoke tests only
npm run test:api         # API tests only
npm run test:headed      # UI tests with the browser visible
npm run typecheck        # tsc --noEmit

npm run allure:serve     # open the Allure report (needs Java)
```
