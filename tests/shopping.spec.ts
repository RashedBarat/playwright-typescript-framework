import { test, expect } from '../fixtures/pages';

test.beforeEach(async ({ dashboardPage, shoppingPage }) => {
    await dashboardPage.goto();
    await shoppingPage.openShoppingPage();
    await expect(shoppingPage.headings).toHaveText('Products');
});

test('adding a laptop checkout items', async ({ shoppingPage }) => {
    await expect(shoppingPage.checkoutItems).toContainText('0');
    await shoppingPage.addProductToCart('Laptop');
    await expect(shoppingPage.checkoutItems).toContainText('1');
});

test('adding a mobile checkout items', async ({ shoppingPage }) => {
    await expect(shoppingPage.checkoutItems).toContainText('0');
    await shoppingPage.addProductToCart('Laptop');
    await shoppingPage.addProductToCart('Mobile');
    await expect(shoppingPage.checkoutItems).toContainText('2');
});

test('cart shows the right grand total', async ({ shoppingPage }) => {
    await shoppingPage.addProductToCart('Laptop');
    await shoppingPage.addProductToCart('Mobile');
    await shoppingPage.openCart();
    await expect(shoppingPage.grandTotal).toContainText('$2500.00');
});

test('user can place an order', async ({ shoppingPage, page }) => {
  await shoppingPage.addProductToCart('Laptop');
  await shoppingPage.checkoutItems.click();
  await shoppingPage.placeOrderButton.click();
  await expect(page.getByText('Order placed successfully!')).toBeVisible();
});
