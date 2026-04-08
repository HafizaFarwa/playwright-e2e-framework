import { Page, expect } from '@playwright/test';
import { CheckoutLocators } from './checkout-locators';

export class CheckoutActions {
    readonly page: Page;
    readonly locators: CheckoutLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new CheckoutLocators(page);
    }

    async fillCheckoutForm(firstName: string, lastName: string, zip: string) {
        await this.locators.firstNameInput.fill(firstName);
        await this.locators.lastNameInput.fill(lastName);
        await this.locators.zipCodeInput.fill(zip);
    }

    async clickContinue() {
        await this.locators.continueButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async clickFinish() {
        await this.locators.finishButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async getErrorMessage(): Promise<string> {
        await expect(this.locators.errorMessage).toBeVisible();
        return (await this.locators.errorMessage.textContent()) || '';
    }

    async getItemTotal(): Promise<number> {
        const text = await this.locators.itemTotal.textContent() || '';
        return parseFloat(text.replace('Item total: $', ''));
    }

    async getTax(): Promise<number> {
        const text = await this.locators.tax.textContent() || '';
        return parseFloat(text.replace('Tax: $', ''));
    }

    async getTotal(): Promise<number> {
        const text = await this.locators.totalPrice.textContent() || '';
        return parseFloat(text.replace('Total: $', ''));
    }

    async verifyOrderComplete() {
        await expect(this.locators.completeHeader).toBeVisible();
        await expect(this.locators.completeHeader).toHaveText('Thank you for your order!');
    }

    async completeCheckout(firstName: string, lastName: string, zip: string) {
        await this.fillCheckoutForm(firstName, lastName, zip);
        await this.clickContinue();
        await this.clickFinish();
    }
}
