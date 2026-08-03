import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { SearchTerm: string; ProductName: string };
const productData = DataProvider.getProductData() as ProductData[];
const product = productData.find((item) => item.SearchTerm === 'Tomato') ?? productData[0];

test('Functional - Add and remove product from cart', { tag: '@functional' }, async ({ homePage, page }) => {
  await homePage.open();
  console.log('Verified: homepage opened successfully');
  await homePage.searchProduct(product.SearchTerm);
  await homePage.addProductToCart(product.ProductName);

  await homePage.openCartPreview();
  const cartItem = page.locator('.cart-preview .product-name').filter({ hasText: product.ProductName });
  await expect(cartItem).toBeVisible();
  console.log(`Verified: ${product.ProductName} appears in cart preview`);

  await page.getByRole('listitem').filter({ hasText: product.ProductName }).getByRole('link', { name: '×' }).click();
  await expect(cartItem).toHaveCount(0);
  console.log(`Verified: ${product.ProductName} was removed from cart preview`);
  await expect(page.locator('.cart-count')).toHaveCount(0);
  console.log('Verified: cart count indicator disappeared after removing the product');
});
