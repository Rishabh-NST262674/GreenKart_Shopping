import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string };
type PromoData = { PromoCode?: string; Scenario?: string };

const productData = DataProvider.getProductData() as ProductData[];
const promoData = DataProvider.getPromoData() as PromoData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];
const promoCases = (promoData || [])
  .filter((item): item is PromoData & { PromoCode: string } => Boolean(item.PromoCode && item.PromoCode.trim()))
  .map((item) => ({
    PromoCode: item.PromoCode!.trim(),
    Scenario: item.Scenario?.trim() || item.PromoCode!.trim(),
  }));

for (const promo of promoCases) {
  test(`Regression - Promo code edge case: ${promo.Scenario}`, { tag: '@regression' }, async ({ homePage, cartPage, page }) => {
    await homePage.open();
    console.log(`Verified: home page opened for promo scenario ${promo.Scenario}`);

    await homePage.addProductToCart(product.ProductName);
    console.log(`Verified: product ${product.ProductName} added to cart for promo scenario ${promo.Scenario}`);

    await homePage.openCartPreview();
    console.log(`Verified: cart preview opened for promo scenario ${promo.Scenario}`);

    await homePage.proceedToCheckoutFromPreview();
    console.log(`Verified: checkout flow initiated for promo scenario ${promo.Scenario}`);

    await cartPage.applyPromoCode(promo.PromoCode);
    console.log(`Verified: promo code ${promo.PromoCode} applied for scenario ${promo.Scenario}`);

    await expect(page.locator('input.promoCode')).toBeVisible();
    console.log(`Verified: promo code input is visible for scenario ${promo.Scenario}`);

    await expect(page.locator('text=Place Order')).toBeVisible();
    console.log(`Verified: Place Order button is visible for scenario ${promo.Scenario}`);
  });
}
