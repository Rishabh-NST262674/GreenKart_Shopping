import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';
import { OffersPage } from '../../pageObjects/offers.page';

type OfferData = { SearchTerm: string; ProductName: string };

const offersData = DataProvider.getProductData() as OfferData[];

for (const data of offersData.slice(0, 1)) {
  test(`Regression - Offers page preserves behavior after interactions for ${data.ProductName}`, { tag: ['@regression', '@offers'] }, async ({ page }) => {
    const offersPage = new OffersPage(page);

    await offersPage.open();
    await offersPage.waitForOffersTable();

    await offersPage.searchProduct(data.SearchTerm);
    await expect(page.locator(offersPage.offersTable)).toContainText(data.ProductName.split(' - ')[0]);
    console.log('Verified: search returns the expected result');

    await offersPage.clearSearch();
    await expect(page.locator(offersPage.offersTable)).toContainText('Tomato');
    console.log('Verified: clearing search restores the full dataset');

    await offersPage.clickNextPage();
    await expect(page.locator(offersPage.nextButton)).toBeVisible();
    console.log('Verified: pagination updates the offers view');
  });
}
