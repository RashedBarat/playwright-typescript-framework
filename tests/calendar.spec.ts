import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, calendarPage }) => {
  await dashboardPage.goto();
  await calendarPage.openCalendarPage();
});

test('user can pick a date', async ({ calendarPage }) => {
  await calendarPage.selectDate('December', '2026', '16');
  await expect(calendarPage.selectedDate).toHaveText('Wed, Dec 16, 2026');
});