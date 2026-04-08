import { test, expect } from '@playwright/test';
import { CartActions } from './cart-actions';
import { InventoryActions } from '../inventory/inventory-actions';
import { CommonActions } from '../shared/common-actions';
import { loginData } from '../login/login-data';
import { cartData } from './cart-data';

test.describe('Cart Module', () => {

    let cartActions: CartActions;
    let inventoryActions: InventoryActions;
    let commonActions: CommonActions;

    test.beforeEach(async ({ page }) => {
        cartActions = new CartActions(page);
        inventoryActions = new InventoryActions(page);
        commonActions = new CommonActions(page);
        await commonActions.launchApp(loginData.urls.login);
        await commonActions.login(loginData.validUser.username, loginData.validUser.password);
    });

    test('C012 - Add multiple items and verify cart', async () => {
        await inventoryActions.addProductToCart(cartData.products.backpack);
        await inventoryActions.addProductToCart(cartData.products.bikeLight);
        await commonActions.navigateToCart();

        const items = await cartActions.getCartItemNames();
        expect(items).toContain(cartData.expectedNames.backpack);
        expect(items).toContain(cartData.expectedNames.bikeLight);
        expect(await cartActions.getCartItemCount()).toBe(2);
    });

    test('C013 - Remove item from cart', async () => {
        await inventoryActions.addProductToCart(cartData.products.backpack);
        await commonActions.navigateToCart();
        expect(await cartActions.getCartItemCount()).toBe(1);

        await cartActions.removeFirstItem();
        expect(await cartActions.getCartItemCount()).toBe(0);
    });

    test('C014 - Continue shopping returns to inventory', async () => {
        await commonActions.navigateToCart();
        await cartActions.clickContinueShopping();
        await commonActions.assertURL(cartData.urls.inventory);
    });

    test('C015 - Cart persists after logout and login', async () => {
        await inventoryActions.addProductToCart(cartData.products.boltShirt);
        const badgeBefore = await commonActions.getCartBadgeCount();
        expect(badgeBefore).toBe(1);

        await commonActions.logout();
        await commonActions.login(loginData.validUser.username, loginData.validUser.password);

        await commonActions.navigateToCart();
        const items = await cartActions.getCartItemNames();
        expect(items).toContain(cartData.expectedNames.boltShirt);
    });
});
