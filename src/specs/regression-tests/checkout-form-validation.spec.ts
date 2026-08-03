import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string };
type CheckoutData = { CheckoutActionLabel: string; ProceedButtonLabel: string };
const productData = DataProvider.getProductData() as ProductData[];
const checkoutData = DataProvider.getCheckoutData() as CheckoutData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];
const checkout = checkoutData[0];

test('Regression - Checkout form controls are available', { tag: '@regression' }, async ({ homePage, cartPage, page }) => {
  await homePage.open();
  await expect(page.getByRole('button', { name: 'ADD TO CART' }).first()).toBeVisible();
  console.log('Verified: homepage loaded and ADD TO CART is visible');

  await homePage.addProductToCart(product.ProductName);
  await expect(homePage.getCartCount()).resolves.toBe('1');
  console.log(`Verified: ${product.ProductName} was added and cart count is 1`);

  await homePage.openCartPreview();
  await homePage.proceedToCheckoutFromPreview();
  await expect(page.getByRole('button', { name: checkout.CheckoutActionLabel }).first()).toBeVisible();
  console.log(`Verified: cart preview opened and ${checkout.CheckoutActionLabel} action is visible`);

  await cartPage.proceedToCheckout();
  await expect(page.getByRole('button', { name: checkout.ProceedButtonLabel }).first()).toBeVisible();
  console.log(`Verified: checkout flow advanced and ${checkout.ProceedButtonLabel} button is visible`);
});
