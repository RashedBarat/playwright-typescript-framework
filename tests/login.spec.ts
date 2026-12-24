import { test, expect } from '../fixtures/pages';

test('Login Test', async ({ loginPage }) => {

  await loginPage.goto();
  await loginPage.login('admin', 'Pass@9211');

  await expect(loginPage.signInButton).toBeVisible();

}
)

test('user cannot log in with a wrong password', async ({ loginPage }) => {

  await loginPage.goto();
  await loginPage.login('admin', 'wrongpassword');

  await expect(loginPage.passwordErrorMessage).toBeVisible();

}
)