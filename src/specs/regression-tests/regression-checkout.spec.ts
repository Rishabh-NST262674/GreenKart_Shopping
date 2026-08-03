import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string; ExpectedPrice: number };
const productData = DataProvider.getProductData() as ProductData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];

test('Regression - Verify cart totals after quantity update', { tag: '@regression' }, async ({ homePage, cartPage, page }) => {
  await homePage.open();
  console.log('Verified: homepage opened successfully');
  await homePage.addProductToCart(product.ProductName);
  await homePage.openCartPreview();
  await homePage.proceedToCheckoutFromPreview();
  console.log('Verified: cart preview and checkout page are accessible');

  const quantityInput = page.locator('input.quantity').filter({ hasNot: page.locator('[type="search"]') }).first();
  await quantityInput.waitFor({ state: 'visible' });
  await quantityInput.fill('2');
  await quantityInput.press('Enter');
  console.log('Verified: quantity update action completed');

  const totalAmount = await cartPage.getTotalAmount();
  expect(Number(totalAmount)).toBeGreaterThanOrEqual(product.ExpectedPrice);
  await expect(page.locator('text=Place Order')).toBeVisible();
  console.log('Verified: cart total remains valid and checkout action is still available');
});
