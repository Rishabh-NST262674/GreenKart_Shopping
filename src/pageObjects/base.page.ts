import { Locator, Page } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async click(locator: string | Locator) {
    if (typeof locator === 'string') {
      await this.page.locator(locator).click();
    } else {
      await locator.click();
    }
  }

  async type(locator: string | Locator, text: string) {
    if (typeof locator === 'string') {
      await this.page.locator(locator).fill(text);
    } else {
      await locator.fill(text);
    }
  }

  async selectDropdown(locator: string | Locator, value: string) {
    if (typeof locator === 'string') {
      await this.page.locator(locator).selectOption({ label: value });
    } else {
      await locator.selectOption({ label: value });
    }
  }

  async waitForVisible(locator: string | Locator) {
    if (typeof locator === 'string') {
      await this.page.locator(locator).waitFor({ state: 'visible' });
    } else {
      await locator.waitFor({ state: 'visible' });
    }
  }
}
