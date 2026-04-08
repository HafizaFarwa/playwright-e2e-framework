import { test, expect } from '@playwright/test';
import { LoginActions } from './login-actions';
import { CommonActions } from '../shared/common-actions';
import { loginData } from './login-data';

test.describe('Login Module', () => {

    let loginActions: LoginActions;
    let commonActions: CommonActions;

    test.beforeEach(async ({ page }) => {
        loginActions = new LoginActions(page);
        commonActions = new CommonActions(page);
        await commonActions.launchApp(loginData.urls.login);
    });

    test('C001 - Valid login with standard_user', async () => {
        await loginActions.loginWithCredentials(
            loginData.validUser.username,
            loginData.validUser.password
        );
        await commonActions.assertURL(loginData.urls.inventory);
    });

    test('C002 - Login with locked_out_user shows error', async () => {
        await loginActions.loginWithCredentials(
            loginData.lockedUser.username,
            loginData.lockedUser.password
        );
        const error = await loginActions.getErrorMessage();
        expect(error).toContain(loginData.errorMessages.lockedOut);
    });

    test('C003 - Login with invalid credentials shows error', async () => {
        await loginActions.loginWithCredentials(
            loginData.invalidUser.username,
            loginData.invalidUser.password
        );
        const error = await loginActions.getErrorMessage();
        expect(error).toContain(loginData.errorMessages.invalidCredentials);
    });

    test('C004 - Login with empty fields shows error', async () => {
        await loginActions.clickLoginWithEmptyFields();
        const error = await loginActions.getErrorMessage();
        expect(error).toContain(loginData.errorMessages.usernameRequired);
    });

    test('C005 - Successful login redirects to inventory page', async () => {
        await loginActions.loginWithCredentials(
            loginData.validUser.username,
            loginData.validUser.password
        );
        await commonActions.assertURL(loginData.urls.inventory);
        await expect(commonActions.locators.appLogo).toBeVisible();
    });

    test('C006 - Logout redirects to login page', async () => {
        await loginActions.loginWithCredentials(
            loginData.validUser.username,
            loginData.validUser.password
        );
        await commonActions.logout();
        await loginActions.verifyLoginPageVisible();
    });
});
