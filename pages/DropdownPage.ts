import { Page, Locator } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;
  readonly dropdownLink: Locator;
  readonly selectButton: Locator;
  readonly selectedValue: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropdownLink = page.getByRole('link', { name: 'Dropdown' });
    this.selectButton = page.getByRole('button', { name: 'Select an option' });
    this.selectedValue = page.getByText('Selected Value:');
  }

    async openDropdownPage() {

        await this.dropdownLink.click();

    }

    async selectOption(option: string) {

        await this.selectButton.click();
        await this.page.locator('li').filter({ hasText: option }).click();

    }

}