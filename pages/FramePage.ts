import { Page, Locator, FrameLocator } from '@playwright/test';

export class FramePage {
  readonly page: Page;
  readonly frameLink: Locator;
  readonly wikiFrame: FrameLocator;

  constructor(page: Page) {
    this.page = page;
    this.frameLink = page.getByRole('link', { name: 'Frame' });
    this.wikiFrame = page.frameLocator('iframe[title="Wikipedia Preview"]');
  }

  async openFramePage() {
    await this.frameLink.click();
  }
}