import { Page, Locator } from '@playwright/test';

export class DashboardPage {

    readonly page: Page;
    readonly welcomeMessage: Locator;
    readonly signOutButton: Locator;


    constructor(page: Page) {

        this.page = page;
        this.welcomeMessage = page.getByRole('heading', { name: 'Welcome back, '});
        this.signOutButton = page.getByRole('button', { name: 'Sign Out' });

    }

    async goto() {
        await this.page.goto('/home');
    }

    async signOut() {

        await this.signOutButton.click();
    }


}