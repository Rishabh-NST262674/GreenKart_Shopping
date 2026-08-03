import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { SearchTerm: string; ProductName: string };
type NegativeData = { InvalidSearch: string; InvalidText: string };

const productData = DataProvider.getProductData() as ProductData[];
const negativeData = DataProvider.getNegativeData() as NegativeData[];
const product = productData.find((item) => item.SearchTerm === 'Tomato') ?? productData[0];
const invalidSearch = negativeData[0]?.InvalidSearch || 'xyz';
const invalidText = negativeData[0]?.InvalidText || 'Sorry, no products matched your search!';

test('Functional - Search for a product and handle empty results', { tag: '@functional' }, async ({ homePage, page }) => {
  await homePage.open();

  await homePage.searchProduct(product.SearchTerm);
  await expect(page.getByRole('heading', { name: product.ProductName })).toBeVisible();
  console.log(`Verified: ${product.ProductName} search returns the expected product card`);

  await homePage.searchProduct(invalidSearch);
  //await expect(page.locator("//div[@class='no-results']")).toBeVisible({ timeout: 5000 });
  await expect(page.getByRole('heading', { name: invalidText })).toBeVisible({ timeout: 5000 });
  console.log('Verified: empty search shows a no-results state');
});
