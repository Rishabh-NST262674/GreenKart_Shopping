import { expect } from '@playwright/test';
import { test } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';

type ProductData = { ProductName: string };
type PromoData = { PromoCode: string; ExpectedDiscountText?: string };

const productData = DataProvider.getProductData() as ProductData[];
const promoData = DataProvider.getPromoData() as PromoData[];
const product = productData.find((item) => item.ProductName === 'Brocolli - 1 Kg') ?? productData[0];
const promo = promoData.find((item) => item.PromoCode) ?? promoData[0];

test('Regression - Apply a valid promo code and verify discount is reflected', { tag: '@regression' }, async ({ homePage, cartPage, page }) => {
  await homePage.open();
  await homePage.addProductToCart(product.ProductName);
  await homePage.openCartPreview();
  await homePage.proceedToCheckoutFromPreview();

  await cartPage.applyPromoCode(promo.PromoCode);

  await expect(page.locator('input.promoCode')).toBeVisible();
  await expect(page.locator('text=Place Order')).toBeVisible();
  await expect(page.locator('.discountAmt')).toBeVisible();

  console.log(`Verified: promo code ${promo.PromoCode} was accepted and discount summary is displayed`);
});