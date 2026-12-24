import { test, expect } from '../fixtures/pages';

test('Dashboard Test', async ({ loginPage, dashboardPage }) => {

    await dashboardPage.goto();

    await expect(dashboardPage.welcomeMessage).toBeVisible();

    await dashboardPage.signOut();

    await expect(loginPage.signInButton).toBeVisible();
})