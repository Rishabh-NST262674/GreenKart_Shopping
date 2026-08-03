import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class OffersPage extends BasePage {
  readonly searchBox = '#search-field';
  readonly offersTable = 'table';
  readonly productHeader = 'text=Veg/fruit name';
  readonly priceHeader = 'text="Price"';
  readonly nextButton = 'a[aria-label="Next"]';
  readonly pageTitle = 'text=GREENKART';
  readonly paginationContainer = 'ul.pagination.pull-right';

  constructor(page: Page) {
    super(page);
  }

  async open() {
    await this.navigate('https://rahulshettyacademy.com/seleniumPractise/#/offers');
  }

  async searchProduct(term: string) {
    await this.type(this.searchBox, term);
  }

  async clearSearch() {
    await this.type(this.searchBox, '');
  }

  async sortByProductName() {
    await this.click(this.productHeader);
  }

  async sortByPrice() {
    await this.click(this.priceHeader);
  }

  async clickNextPage() {
    await this.click(this.nextButton);
  }

  async waitForOffersTable() {
    await this.waitForVisible(this.offersTable);
  }
}
