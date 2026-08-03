import { test, expect } from '../../fixtures/custom-fixtures';
import { DataProvider } from '../../helpers/data-provider';
import { ActionKeywords } from '../../keywords/action-keywords';

type ProductData = { SearchTerm: string; ProductName: string };
type CheckoutData = { Country: string };

const productData = DataProvider.getProductData() as ProductData[];
const checkoutData = DataProvider.getCheckoutData() as CheckoutData[];

for (const data of productData) {
  test(`E2E Checkout - ${data.ProductName}`, { tag: '@e2e' }, async ({ homePage, cartPage, checkoutPage, page }) => {
    await homePage.open();
    await expect(page).toHaveTitle(/GreenKart/);
    console.log(`Verified: homepage loaded successfully for ${data.ProductName}`);

    await ActionKeywords.searchAndAddProduct(homePage, data.SearchTerm, data.ProductName);
    await expect(homePage.getCartCount()).resolves.not.toBe('0');
    console.log(`Verified: ${data.ProductName} was added to the cart`);

    await homePage.openCartPreview();
    await homePage.proceedToCheckoutFromPreview();
    await expect(page.locator('text=Place Order')).toBeVisible();
    console.log(`Verified: cart preview opened and Place Order is visible for ${data.ProductName}`);
    await expect(page.locator(`text=${data.ProductName}`)).toBeVisible();
    console.log(`Verified: ${data.ProductName} is visible in the cart summary`);

    await cartPage.proceedToCheckout();
    await expect(page.locator('text=Choose Country')).toBeVisible();
    console.log(`Verified: checkout page loaded for ${data.ProductName}`);

    await checkoutPage.selectCountry(checkoutData[0].Country);
    await checkoutPage.acceptTerms();
    await checkoutPage.clickProceed();

    await expect(page.locator('text=Thank you')).toBeVisible({ timeout: 10000 });
    console.log(`Verified: checkout completed successfully for ${data.ProductName}`);
  });
}
