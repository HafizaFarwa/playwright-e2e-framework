import { Page, expect } from '@playwright/test';
import { CartLocators } from './cart-locators';

export class CartActions {
    readonly page: Page;
    readonly locators: CartLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new CartLocators(page);
    }

    async getCartItemNames(): Promise<string[]> {
        return await this.locators.cartItemNames.allTextContents();
    }

    async getCartItemCount(): Promise<number> {
        return await this.locators.cartItems.count();
    }

    async removeFirstItem() {
        await this.locators.removeButtons.first().click();
    }

    async clickContinueShopping() {
        await this.locators.continueShoppingButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async clickCheckout() {
        await this.locators.checkoutButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async verifyCartPageVisible() {
        await expect(this.locators.cartList).toBeVisible();
    }
}
