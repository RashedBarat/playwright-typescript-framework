import { test, expect } from '../fixtures/pages';
test.use({ storageState: { cookies: [], origins: [] } });

test('Login Test', async ({ loginPage, dashboardPage }) => {

  await loginPage.goto();
  await loginPage.login('admin', 'Pass@9211');

  await expect(dashboardPage.signOutButton).toBeVisible();

}
)

test('user cannot log in with a wrong password', async ({ loginPage }) => {

  await loginPage.goto();
  await loginPage.login('admin', 'wrongpassword');

  await expect(loginPage.passwordErrorMessage).toBeVisible();

}
)