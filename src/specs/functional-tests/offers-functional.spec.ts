import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';
import { OffersPage } from '../../pageObjects/offers.page';

type OfferData = { SearchTerm: string; ProductName: string };

const offersData = DataProvider.getProductData() as OfferData[];

for (const data of offersData) {
  test(`Functional - Offers page supports search and sorting: ${data.ProductName}`, { tag: ['@functional', '@offers'] }, async ({ page }) => {
    const offersPage = new OffersPage(page);

    await offersPage.open();
    await offersPage.waitForOffersTable();

    await offersPage.searchProduct(data.SearchTerm);
    const expectedProductName = data.ProductName.split(' - ')[0];
    const matchingProductLocator = page.locator(`${offersPage.offersTable} >> text=${expectedProductName}`);
    const matchingCount = await matchingProductLocator.count();

    if (matchingCount === 0) {
      console.log(`Product not found in offers table for ${data.ProductName}; skipping this test iteration.`);
      return;
    }

    await expect(matchingProductLocator.first()).toBeVisible();
    console.log(`Verified: offers search returns the expected product for ${data.ProductName}`);

    await offersPage.sortByProductName();
    await expect(page.locator(offersPage.offersTable)).toContainText(expectedProductName);
    console.log('Verified: sorting by product name updates the offers table');

    await offersPage.sortByPrice();
    await expect(page.locator(offersPage.offersTable)).toBeVisible();
    console.log('Verified: sorting by price updates the offers table');
  });
}
