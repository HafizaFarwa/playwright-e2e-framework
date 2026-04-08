import { Page, Locator } from '@playwright/test';

export class CheckoutLocators {
    readonly page: Page;

    // Checkout Step One
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly zipCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;
    readonly errorMessage: Locator;

    // Checkout Step Two (Overview)
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly totalPrice: Locator;
    readonly finishButton: Locator;

    // Checkout Complete
    readonly completeHeader: Locator;
    readonly completeText: Locator;
    readonly backHomeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Step One
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.zipCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.cancelButton = page.locator('#cancel');
        this.errorMessage = page.locator('[data-test="error"]');

        // Step Two
        this.itemTotal = page.locator('.summary_subtotal_label');
        this.tax = page.locator('.summary_tax_label');
        this.totalPrice = page.locator('.summary_total_label');
        this.finishButton = page.locator('#finish');

        // Complete
        this.completeHeader = page.locator('.complete-header');
        this.completeText = page.locator('.complete-text');
        this.backHomeButton = page.locator('#back-to-products');
    }
}
