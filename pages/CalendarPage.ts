import { Page, Locator } from '@playwright/test';

export class CalendarPage {
    readonly page: Page;
    readonly calendarLink: Locator;
    readonly selectedDate: Locator;
    readonly monthSelect: Locator;
    readonly yearSelect: Locator;
    readonly datePicker: Locator;

    constructor(page: Page) {
        this.page = page;
        this.calendarLink = page.getByRole('link', { name: 'Calender' });
        this.selectedDate = page.getByText('Selected Date', { exact: true }).locator('..').locator('p');
        this.monthSelect = page.getByRole('combobox').nth(0);
        this.yearSelect = page.getByRole('combobox').nth(1);
        this.datePicker = page.locator('div')
            .filter({ hasText: 'Selected Date' })
            .filter({ has: page.getByRole('button', { name: 'Previous month' }) })
            .last();
    }

    async openCalendarPage() {
        await this.calendarLink.click();
    }

    async selectDate(month: string, year: string, day: string) {
        await this.monthSelect.selectOption(month);
        await this.yearSelect.selectOption(year);
        await this.datePicker.getByRole('button', { name: day, exact: true }).click();
    }
}