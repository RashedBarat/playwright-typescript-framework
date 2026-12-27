import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, mouseActionsPage }) => {
    await dashboardPage.goto();
    await mouseActionsPage.openMouseActionsPage();
});

test('left click shows success message', async ({ mouseActionsPage }) => {
    await expect(mouseActionsPage.leftClickMessage).not.toBeVisible();
    await mouseActionsPage.leftClickButton.click();
    await expect(mouseActionsPage.leftClickMessage).toBeVisible();
});

test('hover menu selects Electronics', async ({ mouseActionsPage }) => {
    await mouseActionsPage.hoverAndChoose('Electronics');
    await expect(mouseActionsPage.hoverSelectedValue).toContainText('Electronics');
});

test('drag headphones to the drop zone', async ({ mouseActionsPage }) => {
  await mouseActionsPage.dragToDropZone('Wireless Headphones');
  await expect(mouseActionsPage.dropZone).toContainText('Wireless Headphones');
});