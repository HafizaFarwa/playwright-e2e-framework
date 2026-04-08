import { test, expect } from '@playwright/test';
import { InventoryActions } from './inventory-actions';
import { CommonActions } from '../shared/common-actions';
import { loginData } from '../login/login-data';
import { inventoryData } from './inventory-data';

test.describe('Inventory Module', () => {

    let inventoryActions: InventoryActions;
    let commonActions: CommonActions;

    test.beforeEach(async ({ page }) => {
        inventoryActions = new InventoryActions(page);
        commonActions = new CommonActions(page);
        await commonActions.launchApp(loginData.urls.login);
        await commonActions.login(loginData.validUser.username, loginData.validUser.password);
        await commonActions.assertURL(inventoryData.urls.inventory);
    });

    test('C007 - Verify all 6 products are displayed', async () => {
        const count = await inventoryActions.getProductCount();
        expect(count).toBe(inventoryData.expectedProductCount);
    });

    test('C008 - Sort products A-Z and Z-A', async () => {
        await inventoryActions.sortBy(inventoryData.sortOptions.nameAZ);
        const namesAZ = await inventoryActions.getProductNames();
        const sortedAZ = [...namesAZ].sort();
        expect(namesAZ).toEqual(sortedAZ);

        await inventoryActions.sortBy(inventoryData.sortOptions.nameZA);
        const namesZA = await inventoryActions.getProductNames();
        const sortedZA = [...namesZA].sort().reverse();
        expect(namesZA).toEqual(sortedZA);
    });

    test('C009 - Sort products by price low-high and high-low', async () => {
        await inventoryActions.sortBy(inventoryData.sortOptions.priceLowHigh);
        const pricesLH = await inventoryActions.getProductPrices();
        const sortedLH = [...pricesLH].sort((a, b) => a - b);
        expect(pricesLH).toEqual(sortedLH);

        await inventoryActions.sortBy(inventoryData.sortOptions.priceHighLow);
        const pricesHL = await inventoryActions.getProductPrices();
        const sortedHL = [...pricesHL].sort((a, b) => b - a);
        expect(pricesHL).toEqual(sortedHL);
    });

    test('C010 - Add product to cart updates badge count', async () => {
        const initialCount = await commonActions.getCartBadgeCount();
        await inventoryActions.addProductToCart(inventoryData.products.backpack);
        const newCount = await commonActions.getCartBadgeCount();
        expect(newCount).toBe(initialCount + 1);
    });

    test('C011 - Remove product from inventory page', async () => {
        await inventoryActions.addProductToCart(inventoryData.products.bikeLight);
        const countAfterAdd = await commonActions.getCartBadgeCount();
        expect(countAfterAdd).toBe(1);

        await inventoryActions.removeProductFromCart(inventoryData.products.bikeLight);
        const countAfterRemove = await commonActions.getCartBadgeCount();
        expect(countAfterRemove).toBe(0);
    });
});
