import { Page, Locator } from '@playwright/test';

export class ShoppingPage {

    readonly page: Page;
    readonly headings: Locator;
    readonly shoppingLink: Locator;
    readonly checkoutItems: Locator;
    readonly grandTotal: Locator;
    readonly placeOrderButton: Locator;

    constructor(page: Page) {

        this.page = page;
        this.headings = page.locator('h1');
        this.shoppingLink = page.getByRole('link', { name: 'Shopping' });
        this.checkoutItems = page.getByRole('button', { name: 'Checkout Items' });
        this.grandTotal = page.getByText('Grand Total').locator('..');
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        
    }

    async openShoppingPage() {
        await this.shoppingLink.click();
    }

    productCard(name: string) {
        return this.page.locator('div')
            .filter({ hasText: name })
            .filter({ has: this.page.getByRole('button', { name: 'Add to Cart' }) })
            .last();
    }

    async addProductToCart(name: string) {
        const card = this.productCard(name);
        await card.getByRole('button', { name: 'Add to Cart' }).click();
    }

    async openCart() {
        await this.checkoutItems.click();
    }
}