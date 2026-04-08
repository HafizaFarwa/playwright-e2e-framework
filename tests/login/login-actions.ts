import { Page, expect } from '@playwright/test';
import { LoginLocators } from './login-locators';

export class LoginActions {
    readonly page: Page;
    readonly locators: LoginLocators;

    constructor(page: Page) {
        this.page = page;
        this.locators = new LoginLocators(page);
    }

    async loginWithCredentials(username: string, password: string) {
        await this.locators.usernameInput.fill(username);
        await this.locators.passwordInput.fill(password);
        await this.locators.loginButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async getErrorMessage(): Promise<string> {
        await expect(this.locators.errorMessage).toBeVisible();
        return (await this.locators.errorMessage.textContent()) || '';
    }

    async clearFields() {
        await this.locators.usernameInput.clear();
        await this.locators.passwordInput.clear();
    }

    async clickLoginWithEmptyFields() {
        await this.locators.loginButton.click();
    }

    async verifyLoginPageVisible() {
        await expect(this.locators.usernameInput).toBeVisible();
        await expect(this.locators.passwordInput).toBeVisible();
        await expect(this.locators.loginButton).toBeVisible();
    }
}
