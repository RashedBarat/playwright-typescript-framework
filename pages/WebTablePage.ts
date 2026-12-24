import { Page, Locator } from '@playwright/test';

export class WebTablePage {

    readonly page: Page;
    readonly tableLink: Locator;
    readonly searchBox: Locator;
    readonly orderTable: Locator;

    constructor(page: Page) {

        this.page = page;
        this.tableLink = page.getByRole('link', { name: 'Table' });
        this.searchBox = page.getByPlaceholder('Search orders, customers, status');
        this.orderTable = page.getByRole('table').filter({ hasText: 'Order ID' });

    }

    async open() {
        await this.tableLink.click();
    }

    memberRow(name: string) {
        return this.page.getByRole('row').filter({ hasText: name });
    }

    async searchOrders(text: string) {
        await this.searchBox.fill(text);
    }

    orderRow(orderId: string) {

        return this.orderTable.getByRole('row').filter({ hasText: orderId });

    }

    async cancelOrder(customer: string) {
        
        await this.orderRow(customer).getByRole('button', { name: 'Cancel Order' }).click();
}

}