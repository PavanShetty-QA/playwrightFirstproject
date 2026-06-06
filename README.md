# Sauce Demo Playwright Framework

A production-ready Playwright test automation framework using the **Page Object Model (POM)** design pattern, built to test [Sauce Demo](https://www.saucedemo.com).

## Project Structure

```
├── .github/workflows/   # CI/CD pipeline (GitHub Actions)
├── config/              # Environment config, global teardown
├── data/                # Test data (users, products, checkout)
├── flows/               # Business flow classes (login, checkout)
├── pages/               # Page Object classes
├── components/          # Reusable UI components (header, footer)
├── fixtures/            # Custom Playwright fixtures
├── tests/               # Test specifications
│   ├── auth/            # Login tests + auth setup
│   ├── inventory/       # Product listing tests
│   ├── product-detail/  # Product detail page tests
│   ├── cart/            # Shopping cart tests
│   ├── checkout/        # Checkout flow tests
│   ├── components/      # Header & footer tests
│   └── e2e/             # End-to-end journey tests
├── utils/               # Helpers, constants, logger, API client
└── playwright.config.js
```

## Prerequisites

- Node.js 18+
- Playwright browsers installed
- Java 8+ (optional, for Allure report generation)

## Setup

```bash
npm install
npx playwright install
cp .env.example .env
```

## Running Tests

```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run regression tests only
npm run test:regression

# Run end-to-end journey tests
npm run test:e2e

# Run with UI mode
npm run test:ui

# Run headed (visible browser)
npm run test:headed

# Run on Chromium only (faster)
npm run test:chromium

# Run mobile viewport tests
npm run test:mobile

# Run specific suite
npm run test:auth
npm run test:inventory
npm run test:product-detail
npm run test:cart
npm run test:checkout
npm run test:components
```

## Reports

```bash
# Playwright HTML report
npm run report

# Allure report (requires Java)
npm run allure:report
```

## Code Quality

```bash
npm run lint
npm run lint:fix
npm run format
npm run format:check
```

## Test Tags

| Tag | Description |
|---|---|
| `@smoke` | Critical path tests |
| `@regression` | Full regression suite |
| `@e2e` | End-to-end journey tests |
| `@auth` | Authentication tests |
| `@cart` | Cart-related tests |
| `@checkout` | Checkout tests |

```bash
# Run by tag
npx playwright test --grep @smoke
npx playwright test --grep @regression
```

## Test Users

| Username | Password | Purpose |
|---|---|---|
| standard_user | secret_sauce | Valid login |
| locked_out_user | secret_sauce | Locked account |
| problem_user | secret_sauce | Problem scenarios |
| performance_glitch_user | secret_sauce | Slow performance |

## Design Patterns

| Pattern | Implementation |
|---|---|
| **Page Object Model** | Each page has its own class with locators and actions |
| **Component Pattern** | Header/Footer as shared reusable components |
| **Flow Pattern** | `LoginFlow`, `CheckoutFlow` for multi-step business logic |
| **Custom Fixtures** | Page objects, flows, and API client injected via fixtures |
| **Auth Setup** | Session saved once via `auth.setup.js` |
| **Data-Driven** | External JSON test data files |
| **Tagged Tests** | Smoke, regression, and E2E tags for selective execution |
| **Multi-Browser** | Chromium, Firefox, WebKit + mobile viewport |
| **CI/CD** | GitHub Actions with Playwright + Allure reporting |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `ENV` | staging | Environment name |
| `BASE_URL` | https://www.saucedemo.com | Application URL |
| `TIMEOUT` | 30000 | Test timeout (ms) |
| `LOG_LEVEL` | info | Logger level (debug, info, warn, error) |

## CI/CD

GitHub Actions workflow runs on push/PR to `main`/`master`:

- Installs dependencies and Playwright browsers
- Runs Chromium tests (auth + authenticated + e2e)
- Uploads Playwright HTML report, JUnit XML, and Allure results
- Publishes Allure report to GitHub Pages
