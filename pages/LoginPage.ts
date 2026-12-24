import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly signInButton: Locator
    readonly landingPageMessage: Locator;
    readonly passwordErrorMessage: Locator;


    constructor(page: Page) {

        this.page = page;
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
        this.landingPageMessage = page.getByText(' Your QA Automation Playground ');
        this.passwordErrorMessage = page.getByText('Oops! The credentials are incorrect.');

    }

    async goto() {

        await this.page.goto('/');
    }

    async login(username: string, password: string) {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInButton.click();
    }

}