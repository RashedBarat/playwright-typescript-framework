import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { WebTablePage } from '../pages/WebTablePage';
import { FormPage } from '../pages/FormPage';

type MyFixtures = {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    webTablePage: WebTablePage;
    formPage: FormPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },
    webTablePage: async ({ page }, use) => {
        await use(new WebTablePage(page));
    },
    formPage: async ({ page }, use) => {
        await use(new FormPage(page));
    }
});

export { expect } from '@playwright/test';