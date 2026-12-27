import { Page, Locator } from '@playwright/test';

export class MouseActionsPage {
    readonly page: Page;
    readonly mouseActionsLink: Locator;
    readonly leftClickButton: Locator;
    readonly leftClickMessage: Locator;
    readonly hoverButton: Locator;
    readonly hoverSelectedValue: Locator;
    readonly dropZone: Locator;

    constructor(page: Page) {
        this.page = page;
        this.mouseActionsLink = page.getByRole('link', { name: 'Mouse Actions' });
        this.leftClickButton = page.getByRole('button', { name: 'Mouse Left Click' });
        this.leftClickMessage = page.getByText('Mouse single-click was successful');
        this.hoverButton = page.getByRole('button', { name: 'Hover Me to Choose' });
        this.hoverSelectedValue = page.getByText('Selected value');
        this.dropZone = page.locator('div')
            .filter({ hasText: 'Drop Zone' })
            .filter({ hasNot: page.getByText('Available Items') })
            .last()
            .locator('..');
    }

    async openMouseActionsPage() {
        await this.mouseActionsLink.click();
    }

    async hoverAndChoose(item: string) {
        await this.hoverButton.hover();
        await this.page.getByText(item, { exact: true }).click();
    }

    async dragToDropZone(item: string) {
        await this.dropZone.scrollIntoViewIfNeeded();
        await this.page.getByText(item).dragTo(this.dropZone);

    }
}