# GreenKart Offers Test Plan (Categorized)

## Application Overview

Categorized GreenKart offers page test plan for End-to-End, Smoke, Functional, and Regression coverage.

## Test Scenarios

### 1. End-to-End Testing

**Seed:** `src/specs/seed.spec.ts`

#### 1.1. should load the offers page and complete a basic user journey

**File:** `specs/offers-page/e2e/should-load-offers-page.spec.md`

**Steps:**
  1. Open the offers page and confirm the offers table is available
    - expect: The page loads successfully
    - expect: The offers table is visible
    - expect: The initial data set is displayed

### 2. Smoke Testing

**Seed:** `src/specs/seed.spec.ts`

#### 2.1. should render the offers page core elements

**File:** `specs/offers-page/smoke/should-render-offers-page-core-elements.spec.md`

**Steps:**
  1. Open the offers page
    - expect: The page title contains GreenKart
    - expect: The offers table is visible
    - expect: The search field and pagination controls are visible

### 3. Functional Testing

**Seed:** `src/specs/seed.spec.ts`

#### 3.1. should support search and sorting behavior

**File:** `specs/offers-page/functional/should-support-search-and-sorting.spec.md`

**Steps:**
  1. Enter a valid product term in the search box
    - expect: Matching offers are shown
    - expect: The result set updates correctly
  2. Click the Veg/fruit name and Price headers
    - expect: The table reorders as expected
    - expect: The visible data updates after each sort

### 4. Regression Testing

**Seed:** `src/specs/seed.spec.ts`

#### 4.1. should preserve table behavior after pagination and data changes

**File:** `specs/offers-page/regression/should-preserve-offers-behavior.spec.md`

**Steps:**
  1. Navigate through different pages and change the page size if available
    - expect: The table content updates consistently
    - expect: Layout and headers remain intact
  2. Search for a known product and then clear the search
    - expect: The full dataset is restored
    - expect: No broken or stale rows remain visible
