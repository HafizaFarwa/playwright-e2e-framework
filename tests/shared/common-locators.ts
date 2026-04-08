import { Page, Locator } from '@playwright/test';

export class CommonLocators {
    readonly page: Page;

    // Header
    readonly appLogo: Locator;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;
    readonly hamburgerMenu: Locator;

    // Sidebar Menu
    readonly logoutLink: Locator;
    readonly allItemsLink: Locator;
    readonly aboutLink: Locator;
    readonly resetAppState: Locator;
    readonly closeMenu: Locator;

    constructor(page: Page) {
        this.page = page;

        // Header
        this.appLogo = page.locator('.app_logo');
        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.hamburgerMenu = page.locator('#react-burger-menu-btn');

        // Sidebar Menu
        this.logoutLink = page.locator('#logout_sidebar_link');
        this.allItemsLink = page.locator('#inventory_sidebar_link');
        this.aboutLink = page.locator('#about_sidebar_link');
        this.resetAppState = page.locator('#reset_sidebar_link');
        this.closeMenu = page.locator('#react-burger-cross-btn');
    }
}
