# GreenKart Checkout Test Plan

## Application Overview

Expanded test plan for GreenKart shopping site (https://rahulshettyacademy.com/seleniumPractise/#/) covering homepage browsing, cart operations, checkout navigation, promo behavior, error handling, and stable regression coverage.

## Test Scenarios

### 1. GreenKart Checkout Test Plan

**Seed:** `tests/seed.spec.ts`

#### 1.1. End-to-End Checkout Flow

**File:** `specs/end-to-end-checkout-flow.spec.md`

**Steps:**
  1. Open the GreenKart homepage at https://rahulshettyacademy.com/seleniumPractise/#/
    - expect: Homepage loads successfully
    - expect: Page title contains 'GreenKart'
  2. Search for a product such as 'Tomato' and verify results update
    - expect: Search filters product cards
    - expect: Expected product appears in results
  3. Add two products to the cart and verify cart count updates
    - expect: Cart item count increments for each added item
    - expect: Added products appear in the cart preview
  4. Open the cart preview from the cart icon and verify item details
    - expect: Cart preview shows selected product names
    - expect: Cart preview shows item quantity and price
  5. Click PROCEED TO CHECKOUT
    - expect: Cart page loads
    - expect: Selected products are visible in the cart table
    - expect: Total amount is displayed
  6. Change the quantity of a product on the cart page and verify totals update
    - expect: Product quantity updates correctly
    - expect: Total amount recalculates to reflect quantity change
  7. Click Place Order on the cart page
    - expect: Checkout page loads
    - expect: Country dropdown is visible
    - expect: Terms and conditions checkbox is visible
    - expect: Proceed button is visible
  8. Select India in the country dropdown and accept terms
    - expect: India is selected successfully
    - expect: Terms and conditions checkbox is checked
  9. Click Proceed to complete the checkout
    - expect: Checkout completes or a final confirmation message appears
    - expect: No client-side error occurs during submission

#### 1.2. Smoke Test for Checkout Navigation

**File:** `specs/smoke-checkout-navigation.spec.md`

**Steps:**
  1. Open the GreenKart homepage
    - expect: Homepage loads successfully
    - expect: Product listing is visible
  2. Add a product to cart and open the cart preview
    - expect: Cart counter updates
    - expect: Cart preview displays the item
  3. Click PROCEED TO CHECKOUT
    - expect: Cart page loads
    - expect: Total amount and Place Order button are visible
  4. Click Place Order
    - expect: Checkout page loads
    - expect: Country selection dropdown is visible
    - expect: Proceed button is available
  5. Verify the checkout page includes a terms checkbox
    - expect: Terms checkbox is visible
    - expect: Proceed button is visible

#### 1.3. Functional Tests for Cart and Checkout

**File:** `specs/functional-cart-checkout.spec.md`

**Steps:**
  1. Search for a product using the homepage search
    - expect: Search results are filtered
    - expect: Expected product appears in results
  2. Search for a non-existent product such as 'xyz'
    - expect: No results are displayed or filtered list is empty
    - expect: The app handles no-match search gracefully
  3. Add a product to the cart
    - expect: Cart count increases by one
    - expect: Cart preview shows the item
  4. Remove the item from the cart preview
    - expect: Cart count decreases
    - expect: Cart becomes empty or preview clears the item
  5. Add multiple products and verify cart page summary details
    - expect: Product row shows name, quantity, price, and total
    - expect: Total Amount, Discount, and Total After Discount are present
  6. Attempt promo code application with an invalid code
    - expect: Discount remains 0%
    - expect: No incorrect total calculation occurs
  7. Apply a valid promo code and verify discount is reflected
    - expect: A valid promo code is accepted
    - expect: Discount percentage or amount updates correctly
    - expect: Total After Discount changes accordingly
  8. Verify the checkout page default country selection is disabled or set to Select
    - expect: Dropdown default value is not a valid country
    - expect: User must choose a valid country
  9. Select a valid country and agree to terms before proceeding
    - expect: Country selection is accepted
    - expect: Terms checkbox can be toggled
    - expect: Proceed button is enabled after agreeing
  10. Click the Terms & Conditions link if available
    - expect: The app displays the terms policy or navigates appropriately
    - expect: The link is functional

#### 1.4. Regression Tests for Stable Checkout Features

**File:** `specs/regression-checkout-features.spec.md`

**Steps:**
  1. Open the homepage and verify product cards are visible
    - expect: Each product card displays name, price, and ADD TO CART button
  2. Add products to cart and verify persistence in the cart preview after reopening
    - expect: Cart contents remain after closing and reopening the preview
    - expect: Cart count remains consistent
  3. Validate cart total computation for multiple items
    - expect: Total amount equals sum of item totals
    - expect: Displayed values match expected calculations
  4. Verify item quantity adjustment updates totals on the cart page
    - expect: Adjusting quantity changes the line total
    - expect: Total amount updates to reflect the new quantity
  5. Remove a product from the cart and verify the count and totals adjust
    - expect: Removed item disappears from the cart
    - expect: Cart counter and totals update correctly
  6. Verify checkout page form fields and controls
    - expect: Country dropdown contains India
    - expect: Terms checkbox exists
    - expect: Proceed button is visible
  7. Validate the checkout flow with an accepted country and terms
    - expect: The app completes or advances without errors
    - expect: No JavaScript console errors occur
  8. Test promo code edge cases including empty and special-character input
    - expect: App handles invalid promo input without crashing
    - expect: Discount stays unchanged for invalid codes
  9. Verify empty cart behavior if a user removes all items and attempts checkout
    - expect: The app prevents checkout or shows an empty cart state
    - expect: No unexpected errors occur
