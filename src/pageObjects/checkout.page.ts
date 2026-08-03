import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CheckoutPage extends BasePage {
  readonly countryDropdown = 'select';
  readonly termsCheckbox = 'input[type="checkbox"]';
  readonly proceedButton = 'button:has-text("Proceed")';

  constructor(page: Page) {
    super(page);
  }

  async selectCountry(country: string) {
    await this.selectDropdown(this.countryDropdown, country);
  }

  async acceptTerms() {
    await this.click(this.termsCheckbox);
  }

  async clickProceed() {
    await this.click(this.proceedButton);
  }
}
