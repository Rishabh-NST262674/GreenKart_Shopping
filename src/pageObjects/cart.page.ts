import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly cartTable = 'table';
  readonly promoCodeInput = 'input.promoCode';
  readonly applyButton = 'button:has-text("Apply")';
  readonly placeOrderButton = 'button:has-text("Place Order")';
  readonly totalAmountValue = '.totAmt';
  readonly totalAfterDiscount = '.discountAmt';

  constructor(page: Page) {
    super(page);
  }

  async verifyProductInCart(productName: string) {
    return await this.page.locator(`${this.cartTable} >> text=${productName}`).count();
  }

  async proceedToCheckout() {
    await this.click(this.placeOrderButton);
  }

  async applyPromoCode(code: string) {
    await this.type(this.promoCodeInput, code);
    await this.click(this.applyButton);
  }

  async getTotalAmount() {
    return await this.page.locator(this.totalAmountValue).innerText();
  }

  async getTotalAfterDiscount() {
    return await this.page.locator(this.totalAfterDiscount).innerText();
  }
}
