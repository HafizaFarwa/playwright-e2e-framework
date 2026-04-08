import { Page, expect } from '@playwright/test';
import { CommonLocators } from './common-locators';

export class CommonActions {
    readonly page: Page;
    readonly locators: CommonLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new CommonLocators(page);
    }

    async launchApp(path: string = '/') {
        await this.page.goto(path);
        await this.page.waitForLoadState('domcontentloaded');
    }

    async login(username: string, password: string) {
        await this.page.locator('#user-name').fill(username);
        await this.page.locator('#password').fill(password);
        await this.page.locator('#login-button').click();
    }

    async assertURL(expectedPath: string) {
        await expect(this.page).toHaveURL(new RegExp(expectedPath));
    }

    async getCartBadgeCount(): Promise<number> {
        const isVisible = await this.locators.cartBadge.isVisible();
        if (!isVisible) return 0;
        const text = await this.locators.cartBadge.textContent();
        return parseInt(text || '0', 10);
    }

    async navigateToCart() {
        await this.locators.cartIcon.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async openSidebarMenu() {
        await this.locators.hamburgerMenu.click();
        await this.locators.logoutLink.waitFor({ state: 'visible' });
    }

    async logout() {
        await this.openSidebarMenu();
        await this.locators.logoutLink.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async resetAppState() {
        await this.openSidebarMenu();
        await this.locators.resetAppState.click();
        await this.locators.closeMenu.click();
    }
}
