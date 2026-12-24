import { test as setup, expect } from '../fixtures/pages';

setup('log in once and save the session', async ({ loginPage, dashboardPage, page }) => {
  await loginPage.goto();
  await loginPage.login('admin', 'Pass@9211');
  await expect(dashboardPage.signOutButton).toBeVisible();
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});