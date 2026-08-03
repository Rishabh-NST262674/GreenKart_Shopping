import { test as base } from '@playwright/test';
import { HomePage } from '../pageObjects/home.page';
import { CartPage } from '../pageObjects/cart.page';
import { CheckoutPage } from '../pageObjects/checkout.page';

type PagesFixtures = {
  homePage: HomePage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<PagesFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export const expect = test.expect;
