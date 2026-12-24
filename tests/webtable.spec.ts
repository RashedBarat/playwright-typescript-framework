import { test, expect } from '../fixtures/pages';
import members from '../test-data/members.json';


test.beforeEach(async ({ loginPage, webTablePage }) => {
    await loginPage.goto();
    await loginPage.login('admin', 'Pass@9211');
    await webTablePage.open();
});


for (const m of members) {

    test(`${m.name} is shown as ${m.status}`, async ({ webTablePage }) => {

        await expect(webTablePage.memberRow(m.name)).toContainText(m.status);
    }
    )
}

test('Search for orders', async ({ webTablePage }) => {
    
    await webTablePage.searchOrders('Nexus Media');

    await expect(webTablePage.orderRow('Nexus Media')).toBeVisible();
    await expect(webTablePage.orderRow('Acme Corp')).not.toBeVisible();

})

test('Cancel order', async ({ webTablePage }) => {

    await webTablePage.cancelOrder('Nexus Media');
    await expect(webTablePage.orderRow('Nexus Media')).not.toBeVisible();

}
)