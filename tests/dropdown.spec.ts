import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, dropdownPage }) => {

  await dashboardPage.goto();
  await dropdownPage.openDropdownPage();

});

test('user can select Vue.js', async ({ dropdownPage, page }) => {

  await dropdownPage.selectOption('Vue.js');
  await expect(page.getByRole('button', { name: 'Vue.js' })).toBeVisible();
  await expect(dropdownPage.selectedValue).toHaveText('Selected Value: Vue.js');

});