import { test, expect } from '@playwright/test';
import { CheckoutActions } from './checkout-actions';
import { CartActions } from '../cart/cart-actions';
import { InventoryActions } from '../inventory/inventory-actions';
import { CommonActions } from '../shared/common-actions';
import { loginData } from '../login/login-data';
import { checkoutData } from './checkout-data';

test.describe('Checkout Module', () => {

    let checkoutActions: CheckoutActions;
    let cartActions: CartActions;
    let inventoryActions: InventoryActions;
    let commonActions: CommonActions;

    test.beforeEach(async ({ page }) => {
        checkoutActions = new CheckoutActions(page);
        cartActions = new CartActions(page);
        inventoryActions = new InventoryActions(page);
        commonActions = new CommonActions(page);

        // Login and add a product to cart
        await commonActions.launchApp(loginData.urls.login);
        await commonActions.login(loginData.validUser.username, loginData.validUser.password);
        await inventoryActions.addProductToCart(checkoutData.products.backpack);
        await commonActions.navigateToCart();
        await cartActions.clickCheckout();
    });

    test('C016 - Complete checkout happy path', async () => {
        await checkoutActions.completeCheckout(
            checkoutData.validInfo.firstName,
            checkoutData.validInfo.lastName,
            checkoutData.validInfo.zip
        );
        await checkoutActions.verifyOrderComplete();
    });

    test('C017 - Checkout with missing first name shows error', async () => {
        await checkoutActions.fillCheckoutForm('', checkoutData.validInfo.lastName, checkoutData.validInfo.zip);
        await checkoutActions.clickContinue();
        const error = await checkoutActions.getErrorMessage();
        expect(error).toContain(checkoutData.errorMessages.firstNameRequired);
    });

    test('C018 - Checkout with missing zip code shows error', async () => {
        await checkoutActions.fillCheckoutForm(checkoutData.validInfo.firstName, checkoutData.validInfo.lastName, '');
        await checkoutActions.clickContinue();
        const error = await checkoutActions.getErrorMessage();
        expect(error).toContain(checkoutData.errorMessages.zipRequired);
    });

    test('C019 - Verify item total + tax = grand total', async () => {
        await checkoutActions.fillCheckoutForm(
            checkoutData.validInfo.firstName,
            checkoutData.validInfo.lastName,
            checkoutData.validInfo.zip
        );
        await checkoutActions.clickContinue();

        const itemTotal = await checkoutActions.getItemTotal();
        const tax = await checkoutActions.getTax();
        const grandTotal = await checkoutActions.getTotal();

        expect(grandTotal).toBeCloseTo(itemTotal + tax, 2);
    });

    test('C020 - Order confirmation message is displayed', async () => {
        await checkoutActions.completeCheckout(
            checkoutData.validInfo.firstName,
            checkoutData.validInfo.lastName,
            checkoutData.validInfo.zip
        );
        await expect(checkoutActions.locators.completeHeader).toHaveText('Thank you for your order!');
        await expect(checkoutActions.locators.completeText).toBeVisible();
    });
});
