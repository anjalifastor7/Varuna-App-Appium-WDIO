import { expect } from '@wdio/globals';
import { step } from '@wdio/allure-reporter';
import LoginPage from '../POM/login.page.js';

describe('Varuna Login Flow', () => {

    it('should launch Varuna and display the login screen', async () => {
        await step('Launching Varuna app and verifying login screen elements',async () => {
            await LoginPage.openApp();
            await expect(LoginPage.appLogo).toBeDisplayed();
        }),

        await expect(LoginPage.emailInput).toBeDisplayed();
        await expect(LoginPage.passwordInput).toBeDisplayed();
        await expect(LoginPage.loginButton).toBeDisplayed();

        await step('Enter login credentials and submit', async () => {
            await LoginPage.login(
                process.env.VARUNA_EMAIL,
                process.env.VARUNA_PASSWORD
            );
        });


    });

});