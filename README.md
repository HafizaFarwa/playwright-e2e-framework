# Playwright E2E Test Automation Framework

![Playwright Tests](https://github.com/HafizaFarwa/playwright-e2e-framework/actions/workflows/playwright.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-1.52-45ba4b?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js)

A production-grade E2E test automation framework built with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** design pattern. Tests run against [SauceDemo](https://www.saucedemo.com) — a sample e-commerce application.

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation & testing |
| TypeScript | Type-safe test development |
| Page Object Model | Design pattern for maintainability |
| GitHub Actions | CI/CD pipeline |
| HTML Reporter | Visual test reports |
| JUnit XML | CI-compatible test results |

## Project Structure

```
playwright-e2e-framework/
├── playwright.config.ts                 # Playwright configuration
├── .github/workflows/playwright.yml     # CI/CD pipeline
├── tests/
│   ├── shared/                          # Reusable utilities
│   │   ├── common-locators.ts           # Global locators (header, cart, menu)
│   │   ├── common-actions.ts            # Global actions (login, navigate, logout)
│   │   └── api-helpers.ts               # API response validators
│   ├── login/                           # Login module
│   │   ├── login-locators.ts            # Login page selectors
│   │   ├── login-actions.ts             # Login business logic
│   │   ├── login-data.ts                # Test data & credentials
│   │   └── login.spec.ts               # 6 test cases (C001-C006)
│   ├── inventory/                       # Inventory module
│   │   ├── inventory-locators.ts        # Product listing selectors
│   │   ├── inventory-actions.ts         # Inventory interactions
│   │   ├── inventory-data.ts            # Product data & sort options
│   │   └── inventory.spec.ts            # 5 test cases (C007-C011)
│   ├── cart/                            # Cart module
│   │   ├── cart-locators.ts             # Cart page selectors
│   │   ├── cart-actions.ts              # Cart interactions
│   │   ├── cart-data.ts                 # Cart test data
│   │   └── cart.spec.ts                 # 4 test cases (C012-C015)
│   └── checkout/                        # Checkout module
│       ├── checkout-locators.ts         # Checkout form selectors
│       ├── checkout-actions.ts          # Checkout flow logic
│       ├── checkout-data.ts             # Checkout form data
│       └── checkout.spec.ts             # 5 test cases (C016-C020)
```

## Test Cases (20 Total)

| ID | Module | Test Case |
|---|---|---|
| C001 | Login | Valid login with standard_user |
| C002 | Login | Login with locked_out_user shows error |
| C003 | Login | Login with invalid credentials shows error |
| C004 | Login | Login with empty fields shows error |
| C005 | Login | Successful login redirects to inventory |
| C006 | Login | Logout redirects to login page |
| C007 | Inventory | Verify all 6 products are displayed |
| C008 | Inventory | Sort products A-Z and Z-A |
| C009 | Inventory | Sort by price low-high and high-low |
| C010 | Inventory | Add product to cart updates badge |
| C011 | Inventory | Remove product from inventory page |
| C012 | Cart | Add multiple items and verify cart |
| C013 | Cart | Remove item from cart |
| C014 | Cart | Continue shopping returns to inventory |
| C015 | Cart | Cart persists after logout/login |
| C016 | Checkout | Complete checkout happy path |
| C017 | Checkout | Missing first name shows error |
| C018 | Checkout | Missing zip code shows error |
| C019 | Checkout | Item total + tax = grand total |
| C020 | Checkout | Order confirmation message displayed |

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/HafizaFarwa/playwright-e2e-framework.git
cd playwright-e2e-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (see the browser)
npm run test:headed

# Run tests with Playwright UI
npm run test:ui

# Run specific module
npm run test:login
npm run test:inventory
npm run test:cart
npm run test:checkout

# View HTML report
npm run report
```

## Design Patterns

### Page Object Model (POM)

Each module follows a strict separation:

- **Locators** (`*-locators.ts`) — All selectors in one place
- **Actions** (`*-actions.ts`) — Business logic using locators
- **Data** (`*-data.ts`) — Test data separated from logic
- **Tests** (`*.spec.ts`) — Clean test orchestration

### Composition over Inheritance

Actions classes use **composition** — they receive `Page` and instantiate their own locators:

```typescript
export class LoginActions {
    readonly page: Page;
    readonly locators: LoginLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new LoginLocators(page);
    }
}
```

### TestRail-Ready Naming

All test cases use `C###` prefix format, ready for TestRail integration:

```typescript
test('C001 - Valid login with standard_user', async () => { ... });
```

## CI/CD

Tests run automatically on every push and pull request via GitHub Actions. Test reports are uploaded as artifacts.

## Author

**Farwa Mahmood** — SQA Engineer
- [LinkedIn](https://www.linkedin.com/in/farwa-mahmood-663a5a20a/)
- [GitHub](https://github.com/HafizaFarwa)
- [Portfolio](https://hafizafarwa.github.io)
