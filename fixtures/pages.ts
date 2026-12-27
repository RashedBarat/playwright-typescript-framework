import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { WebTablePage } from '../pages/WebTablePage';
import { FormPage } from '../pages/FormPage';
import { DropdownPage } from '../pages/DropdownPage';
import { AlertsPage } from '../pages/AlertsPage';
import { FramePage } from '../pages/FramePage';
import { ShoppingPage } from '../pages/ShoppingPage';
import { CalendarPage } from '../pages/CalendarPage';
import { MouseActionsPage } from '../pages/MouseActionsPage';

type MyFixtures = {

    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    webTablePage: WebTablePage;
    formPage: FormPage;
    dropdownPage: DropdownPage;
    alertsPage: AlertsPage;
    framePage: FramePage;
    shoppingPage: ShoppingPage;
    calendarPage: CalendarPage;
    mouseActionsPage: MouseActionsPage;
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
    },
    dropdownPage: async ({ page }, use) => {
        await use(new DropdownPage(page));
    },
    alertsPage: async ({ page }, use) => {
        await use(new AlertsPage(page));
    },
    framePage: async ({ page }, use) => {
        await use(new FramePage(page));
    },
    shoppingPage: async ({ page }, use) => {
        await use(new ShoppingPage(page));
    },
    calendarPage: async ({ page }, use) => {
        await use(new CalendarPage(page));
    },
    mouseActionsPage: async ({ page }, use) => {
        await use(new MouseActionsPage(page));
    },

});

export { expect } from '@playwright/test';