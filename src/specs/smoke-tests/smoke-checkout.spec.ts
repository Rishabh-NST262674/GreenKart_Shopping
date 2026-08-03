import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string };
type CheckoutData = { Country: string; PlaceOrderLabel: string; ChooseCountryLabel: string; ProceedButtonLabel: string };

const productData = DataProvider.getProductData() as ProductData[];
const checkoutData = DataProvider.getCheckoutData() as CheckoutData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];
const checkout = checkoutData[0];

test('Smoke - Navigate to checkout successfully', { tag: '@smoke' }, async ({ homePage, cartPage, page }) => {
  await homePage.open();
  await expect(page.getByRole('button', { name: 'ADD TO CART' }).first()).toBeVisible();
  console.log('Verified: homepage loaded and ADD TO CART is visible');

  await homePage.addProductToCart(product.ProductName);
  await expect(homePage.getCartCount()).resolves.toBe('1');
  console.log(`Verified: ${product.ProductName} was added and cart count is 1`);

  await homePage.openCartPreview();
  await homePage.proceedToCheckoutFromPreview();
  await expect(page.locator(`text=${checkout.PlaceOrderLabel}`)).toBeVisible();
  console.log(`Verified: cart preview opened and ${checkout.PlaceOrderLabel} is visible`);

  await cartPage.proceedToCheckout();
  await expect(page.locator(`text=${checkout.ChooseCountryLabel}`)).toBeVisible();
  console.log(`Verified: checkout page loaded for ${checkout.Country}`);
  await expect(page.locator(`button:has-text("${checkout.ProceedButtonLabel}")`)).toBeVisible();
  console.log(`Verified: ${checkout.ProceedButtonLabel} button is visible on checkout page`);
});