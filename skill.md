# Skill: Hybrid + POM + Excel Data-Driven Framework

## Purpose
This skill describes a reusable Playwright test automation framework pattern based on:
- Hybrid test style
- Page Object Model (POM)
- Excel-driven data sources
- Reusable action keywords

It is written for the `GreenKart_Shopping` project but is intentionally general so it can be applied to other projects using a similar structure.

## Framework Overview

### Core principles
- **Hybrid framework**: combine structured page objects with reusable keyword methods and external data inputs.
- **POM**: keep UI locators and page behavior in `pageObjects` classes, and keep tests focused on business flows.
- **Excel Data-Driven**: store test data in Excel sheets, load it via a data provider, then iterate the test suite using that data.
- **Keyword layer**: centralize common business-level actions in a keyword class so multiple tests can reuse the same flow logic.

## Project structure (example)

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
│  │  └─ home.page.ts
│  └─ specs/
│     ├─ e2e-tests/
│     │  └─ checkout.spec.ts
│     ├─ functional-tests/
│     │  ├─ cart-functional.spec.ts
│     │  └─ search-and-empty-state.spec.ts
│     ├─ regression-tests/
│     │  ├─ checkout-form-validation.spec.ts
│     │  └─ regression-checkout.spec.ts
│     └─ smoke-tests/
│        └─ smoke-checkout.spec.ts
└─ specs/
   ├─ GreenKart_Checkout_Test_Plan.md
   └─ README.md
```

- `src/pageObjects/` - page object classes for each screen or page
- `src/fixtures/custom-fixtures.ts` - Playwright fixture extensions that create page object instances
- `src/helpers/excel-helper.ts` - generic Excel read helper
- `src/helpers/data-provider.ts` - project-specific data provider wrapping Excel helper calls
- `src/keywords/action-keywords.ts` - business-level keyword methods
- `src/specs/` - feature and scenario test files
- `src/data/GreenKartTestData.xlsx` - Excel workbook containing test datasets

## How it works in GreenKart_Shopping

### Custom fixtures
`src/fixtures/custom-fixtures.ts` extends Playwright test fixtures by creating page object instances and making them available in tests.

Example:
- `homePage: HomePage`
- `cartPage: CartPage`
- `checkoutPage: CheckoutPage`

This keeps tests clean and avoids manually instantiating page objects in every spec.

### Page Objects
Each page object class should encapsulate:
- locators
- navigation methods
- UI actions
- helper methods for page-level validation

Example page objects in this project:
- `src/pageObjects/home.page.ts`
- `src/pageObjects/cart.page.ts`
- `src/pageObjects/checkout.page.ts`

### Action Keywords
The keyword layer wraps business flows that span multiple page objects.

Example:
- `ActionKeywords.searchAndAddProduct(homePage, searchTerm, productName)`
- `ActionKeywords.proceedFromCartToCheckout(cartPage)`
- `ActionKeywords.completeCheckout(checkoutPage, country)`

This keeps individual test cases focused on scenario steps instead of low-level UI details.

### Excel data provider
The Excel helper reads data from a workbook and returns arrays of objects.

Example pattern:
- `DataProvider.getProductData()` → reads `Products` sheet
- `DataProvider.getCheckoutData()` → reads `Checkout` sheet
- `DataProvider.getNegativeData()` → reads `Negative` sheet

Tests use this data provider with typed row objects and iterate through data sets.

## Writing a new test case

1. Add data to the Excel workbook or create a new sheet.
2. Add a corresponding method in `src/helpers/data-provider.ts` if needed.
3. Add or update page objects in `src/pageObjects/` for the new page or UI flow.
4. Add a keyword method in `src/keywords/action-keywords.ts` for the common flow.
5. Write the spec in `src/specs/` using data from `DataProvider` and page objects from fixtures.
6. Use tags for filtering, e.g. `@smoke`, `@functional`, `@regression`, `@e2e`.
7. Add short verification logs for important steps so terminal runs clearly show what passed.

## Best practices for reuse across projects

- Keep the page object layer isolated from business logic.
- Keep the keyword layer isolated from data retrieval.
- Keep tests small and readable: describe flows, not implementation details.
- Use a generic Excel helper that can read any workbook and sheet.
- Use typed row objects so test data fields are explicit.
- Use fixture composition to provide page objects and shared utilities in tests.
- Add concise verification logs for critical steps to make terminal execution easier to follow during debugging.

## Example test pattern

```ts
import { test, expect } from '../fixtures/custom-fixtures';
import { DataProvider } from '../helpers/data-provider';
import { ActionKeywords } from '../keywords/action-keywords';

type ProductData = { SearchTerm: string; ProductName: string };
const productData = DataProvider.getProductData() as ProductData[];

for (const data of productData) {
  test(`E2E Checkout - ${data.ProductName}`, { tag: '@e2e' }, async ({ homePage, cartPage, checkoutPage, page }) => {
    await homePage.open();
    console.log(`Verified: home page opened for ${data.ProductName}`);

    await ActionKeywords.searchAndAddProduct(homePage, data.SearchTerm, data.ProductName);
    console.log(`Verified: product ${data.ProductName} was added to the cart`);

    await homePage.openCartPreview();
    await cartPage.proceedToCheckout();
    await checkoutPage.selectCountry('India');
    await checkoutPage.acceptTerms();
    await checkoutPage.clickProceed();

    await expect(page.locator('text=Thank you')).toBeVisible({ timeout: 10000 });
    console.log(`Verified: checkout completed successfully for ${data.ProductName}`);
  });
}
```

## Adapting to other projects

For a different application, keep the same architecture:
- Replace `pageObjects` with application-specific page classes.
- Replace Excel sheet names with the new project's data model.
- Keep `custom-fixtures.ts` to instantiate the new page objects.
- Keep `action-keywords.ts` for the new page workflows.
- Keep `excel-helper.ts` generic so it can read any workbook.

This skill is designed as a template for any Playwright project that uses POM, keyword-driven flows, and Excel-based test data.
