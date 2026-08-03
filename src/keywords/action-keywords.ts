import { HomePage } from '../pageObjects/home.page';
import { CartPage } from '../pageObjects/cart.page';
import { CheckoutPage } from '../pageObjects/checkout.page';

export class ActionKeywords {
  static async searchAndAddProduct(homePage: HomePage, searchTerm: string, productName: string) {
    await homePage.searchProduct(searchTerm);
    await homePage.addProductToCart(productName);
  }

  static async proceedFromCartToCheckout(cartPage: CartPage) {
    await cartPage.proceedToCheckout();
  }

  static async completeCheckout(checkoutPage: CheckoutPage, country: string) {
    await checkoutPage.selectCountry(country);
    await checkoutPage.acceptTerms();
    await checkoutPage.clickProceed();
  }
}
