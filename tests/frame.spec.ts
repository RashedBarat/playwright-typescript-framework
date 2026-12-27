import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, framePage }) => {
  await dashboardPage.goto();
  await framePage.openFramePage();
});

test('wikipedia loads inside the frame', async ({ framePage }) => {
  const wiki = framePage.wikiFrame;
  await expect(wiki.getByText('The Free Encyclopedia')).toBeVisible();
});