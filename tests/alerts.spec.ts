import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, alertsPage }) => {
  await dashboardPage.goto();
  await alertsPage.openAlertsPage();
});

test('simple alert shows the right message', async ({ alertsPage, page }) => {
  page.once('dialog', async dialog => {
    expect(dialog.message()).toContain('native JavaScript alert');
    await dialog.accept();
  });
  await alertsPage.simpleAlertButton.click();
});