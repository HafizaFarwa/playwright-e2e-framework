import { Page, expect } from '@playwright/test';
import { InventoryLocators } from './inventory-locators';

export class InventoryActions {
    readonly page: Page;
    readonly locators: InventoryLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new InventoryLocators(page);
    }

    async getProductNames(): Promise<string[]> {
        const names = await this.locators.productNames.allTextContents();
        return names;
    }

    async getProductPrices(): Promise<number[]> {
        const priceTexts = await this.locators.productPrices.allTextContents();
        return priceTexts.map(p => parseFloat(p.replace('$', '')));
    }

    async getProductCount(): Promise<number> {
        return await this.locators.inventoryItems.count();
    }

    async sortBy(option: string) {
        await this.locators.sortDropdown.selectOption(option);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async addProductToCart(productId: string) {
        await this.locators.addToCartByProduct(productId).click();
    }

    async removeProductFromCart(productId: string) {
        await this.locators.removeByProduct(productId).click();
    }

    async verifyInventoryPageVisible() {
        await expect(this.locators.inventoryList).toBeVisible();
    }
}
