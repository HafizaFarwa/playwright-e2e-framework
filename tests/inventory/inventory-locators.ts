import { Page, Locator } from '@playwright/test';

export class InventoryLocators {
    readonly page: Page;

    readonly inventoryList: Locator;
    readonly inventoryItems: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly sortDropdown: Locator;
    readonly addToCartButtons: Locator;
    readonly removeButtons: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryList = page.locator('.inventory_list');
        this.inventoryItems = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.addToCartButtons = page.locator('button[id^="add-to-cart"]');
        this.removeButtons = page.locator('button[id^="remove"]');
    }

    addToCartByProduct(productId: string): Locator {
        return this.page.locator(`#add-to-cart-${productId}`);
    }

    removeByProduct(productId: string): Locator {
        return this.page.locator(`#remove-${productId}`);
    }
}
