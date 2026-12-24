import { test, expect } from '../fixtures/pages';

test('Dashboard Test', async ({ loginPage, dashboardPage }) => {

    await loginPage.goto();
    await loginPage.login('admin', 'Pass@9211');

    await expect(dashboardPage.welcomeMessage).toBeVisible();

    await dashboardPage.signOut();

    await expect(loginPage.signInButton).toBeVisible();
})