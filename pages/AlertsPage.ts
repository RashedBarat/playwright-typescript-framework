import { Page, Locator } from '@playwright/test';

export class AlertsPage {
  readonly page: Page;
  readonly alertsLink: Locator;
  readonly simpleAlertButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.alertsLink = page.getByRole('link', { name: 'Alerts & Windows' });
    this.simpleAlertButton = page.getByRole('button', { name: 'Simple Alert' });
  }

  async openAlertsPage() {
    await this.alertsLink.click();
  }
}