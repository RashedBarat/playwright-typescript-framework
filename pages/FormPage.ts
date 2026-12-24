import { Page, Locator } from '@playwright/test';

export class FormPage {

    readonly page: Page;
    readonly formPage: Locator;
    readonly formPageMessage: Locator;
    readonly selectTag: Locator;
    readonly fullName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly mobile: Locator;
    readonly website: Locator;
    readonly age: Locator;
    readonly primaryRole: Locator;
    readonly notifications: Locator;
    readonly resume: Locator;
    readonly bio: Locator;
    readonly submitButton: Locator;
    readonly payload: Locator;


    constructor(page: Page) {

        this.page = page;
        this.formPage = page.getByRole('link', { name: 'Form' });
        this.formPageMessage = page.getByText('1. Text & Numeric Inputs');
        this.selectTag = page.getByText('2. Selections & Choices');
        this.fullName = page.locator('input[name="fullName"]');
        this.email = page.locator('input[name="email"]');
        this.password = page.locator('input[name="password"]');
        this.mobile = page.locator('input[name="phone"]');
        this.website = page.locator('input[name="website"]');
        this.age = page.locator('input[name="age"]');
        this.primaryRole = page.locator('select[name="role"]');
        this.notifications = page.locator('input[name="notifications"]');
        this.resume = page.locator('input[name="resume"]');
        this.bio = page.locator('textarea[name="bio"]');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
        this.payload = page.locator('pre');

    }

    async openFormPage() {

        await this.formPage.click();
    }

    async fillForm(fullName: string, email: string, password: string, mobile: string, website: string, age: string) {

        await this.fullName.fill(fullName);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.mobile.fill(mobile);
        await this.website.fill(website);
        await this.age.fill(age);

    }

    async choosePrimaryRole(role: string) {

        await this.primaryRole.selectOption(role);
    }

    genderOption(gender: string) {
        return this.page.locator(`input[name="gender"][value="${gender}"]`);
    }

    interestOption(interest: string) {
        return this.page.locator(`input[name="interests"][value="${interest}"]`);
    }

    async uploadResume(filePath: string) {
        await this.resume.setInputFiles(filePath);
    }

}


