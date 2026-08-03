# Skill: Hybrid + POM + Excel Data-Driven Framework

## Purpose
This skill describes the reusable Playwright test automation pattern used in the GreenKart_Shopping repository. It combines:
- Hybrid test style
- Page Object Model (POM)
- Excel-driven data sources
- Reusable action keywords

It is written for this project but remains general enough to apply to similar web automation suites.

## Framework Overview

### Core principles
- **Hybrid framework**: combine structured page objects with reusable keyword methods and external data inputs.
- **POM**: keep UI locators and page behavior in page object classes, and keep tests focused on business flows.
- **Excel Data-Driven**: store test data in Excel sheets, load it through a data provider, and iterate scenarios from that data.
- **Keyword layer**: centralize business-level actions in a keyword class so multiple tests can reuse the same flow logic.

## Current project structure

```text
GreenKart_Shopping/
├─ package.json
├─ playwright.config.ts
├─ src/
│  ├─ data/
│  │  ├─ GreenKartTestData.xlsx
│  │  └─ README.md
│  ├─ fixtures/
│  │  └─ custom-fixtures.ts
│  ├─ helpers/
│  │  ├─ excel-helper.ts
│  │  └─ data-provider.ts
│  ├─ keywords/
│  │  └─ action-keywords.ts
│  ├─ pageObjects/
│  │  ├─ base.page.ts
│  │  ├─ cart.page.ts
│  │  ├─ checkout.page.ts
│  │  ├─ home.page.ts
│  │  └─ offers.page.ts
│  └─ specs/
│     ├─ e2e-tests/
│     │  ├─ checkout.spec.ts
│     │  └─ offers-e2e.spec.ts
│     ├─ functional-tests/
│     │  ├─ cart-functional.spec.ts
│     │  ├─ offers-functional.spec.ts
│     │  └─ search-and-empty-state.spec.ts
│     ├─ regression-tests/
│     │  ├─ checkout-form-validation.spec.ts
│     │  ├─ offers-regression.spec.ts
│     │  ├─ promo-code-edge-cases.spec.ts
│     │  ├─ regression-checkout.spec.ts
│     │  └─ valid-promo-code.spec.ts
│     ├─ smoke-tests/
│     │  ├─ offers-smoke.spec.ts
│     │  ├── smoke-checkout.spec.ts
│     │  └─ terms-checkbox-smoke.spec.ts
│     └─ seed.spec.ts
```

- src/pageObjects/ - page object classes for each UI area or flow
- src/fixtures/custom-fixtures.ts - Playwright fixture extensions that create page object instances
- src/helpers/excel-helper.ts - generic Excel read helper
- src/helpers/data-provider.ts - project-specific data provider wrapping Excel helper calls
- src/keywords/action-keywords.ts - reusable business-flow methods
- src/specs/ - feature and scenario tests organized by suite type
- src/data/GreenKartTestData.xlsx - Excel workbook containing reusable test datasets

## How it works in GreenKart_Shopping

### Custom fixtures
The custom fixture file extends Playwright test fixtures so each test receives page objects directly.

Common fixture values include:
- homePage
- cartPage
- checkoutPage
- offersPage

This keeps tests clean and avoids manually instantiating page objects in every spec.

### Page Objects
Each page object class should encapsulate:
- locators
- navigation methods
- UI actions
- helper methods for page-level validation

### Action Keywords
The keyword layer wraps business flows that span multiple page objects.

Examples:
- ActionKeywords.searchAndAddProduct(homePage, searchTerm, productName)
- ActionKeywords.proceedFromCartToCheckout(cartPage)
- ActionKeywords.completeCheckout(checkoutPage, country)

### Excel data provider
The Excel helper reads a workbook and returns arrays of objects for test scenarios.

Typical usage patterns include:
- DataProvider.getProductData()
- DataProvider.getCheckoutData()
- DataProvider.getNegativeData()

## Writing a new test case

1. Add data to the Excel workbook or create a new sheet.
2. Add a corresponding method in src/helpers/data-provider.ts if needed.
3. Add or update page objects in src/pageObjects/ for the new flow.
4. Add a keyword method in src/keywords/action-keywords.ts for the shared flow.
5. Write the spec in src/specs/ using data from DataProvider and page objects from fixtures.
6. Use tags for filtering, for example @smoke, @functional, @regression, and @e2e.
7. Add short verification logs for important steps so terminal runs clearly show what passed.

## Best practices for reuse across projects

- Keep the page object layer isolated from business logic.
- Keep the keyword layer isolated from data retrieval.
- Keep tests small and readable: describe flows, not implementation details.
- Use a generic Excel helper that can read any workbook and sheet.
- Use typed row objects so test data fields are explicit.
- Use fixture composition to provide page objects and shared utilities in tests.
- Add concise verification logs for critical steps to make terminal execution easier to follow during debugging.

## Repository guidance

The repository also contains Playwright-focused agent definitions in .github/agents for planning, generating, and debugging tests. Keep those files aligned with any structural changes to the framework.
