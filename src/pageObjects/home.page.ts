import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  readonly searchBox = 'input[type="search"]';
  readonly productCard = '.products .product';
  readonly cartIcon = '.cart-icon';
  readonly cartCount = '.cart-count';
  readonly previewCheckoutButton = 'button:has-text("PROCEED TO CHECKOUT")';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.navigate('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async searchProduct(name: string) {
    await this.type(this.searchBox, name);
  }

  async addProductToCart(productName: string) {
    const product = this.page.locator(`${this.productCard}:has-text("${productName}")`);
    await product.getByRole('button', { name: 'ADD TO CART' }).click();
  }

  async getCartCount() {
    return await this.page.locator(this.cartCount).innerText();
  }

  async openCartPreview() {
    await this.click(this.cartIcon);
  }

  async proceedToCheckoutFromPreview() {
    await this.click(this.previewCheckoutButton);
  }
}
