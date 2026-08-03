import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string };

const productData = DataProvider.getProductData() as ProductData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];

test('Smoke - Verify the checkout page includes a terms checkbox', { tag: '@smoke' }, async ({ homePage, cartPage, page, checkoutPage }) => {
  await homePage.open();
  await homePage.addProductToCart(product.ProductName);
  await homePage.openCartPreview();
  await homePage.proceedToCheckoutFromPreview();
  await cartPage.proceedToCheckout();

  await expect(page.locator(checkoutPage.termsCheckbox)).toBeVisible();
  await expect(page.locator(checkoutPage.proceedButton)).toBeVisible();
  console.log('Verified: terms checkbox and proceed button are visible on the checkout page');
});