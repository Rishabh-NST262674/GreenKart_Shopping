import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';
import { OffersPage } from '../../pageObjects/offers.page';

type OfferData = { SearchTerm: string; ProductName: string };

const offersData = DataProvider.getProductData() as OfferData[];
const smokeOffer = offersData[0];
const smokeExpectedProduct = smokeOffer.ProductName.split(' - ')[0];

test('Smoke - Offers page renders core elements', { tag: ['@smoke', '@offers'] }, async ({ page }) => {
  const offersPage = new OffersPage(page);

  await offersPage.open();
  await offersPage.waitForOffersTable();

  await expect(page.locator(offersPage.pageTitle)).toBeVisible();
  await expect(page.locator(offersPage.offersTable)).toBeVisible();
  await expect(page.locator(offersPage.searchBox)).toBeVisible();
  await expect(page.locator(offersPage.paginationContainer)).toBeVisible();
  console.log('Verified: offers page core elements are visible');

  await offersPage.searchProduct(smokeOffer.SearchTerm);
  await expect(page.locator(offersPage.offersTable)).toContainText(smokeExpectedProduct);
  console.log(`Verified: offers search works for ${smokeOffer.SearchTerm}`);
});
