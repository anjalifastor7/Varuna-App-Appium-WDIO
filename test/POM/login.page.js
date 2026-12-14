import BasePage from './base.page.js';

class LoginPage extends BasePage {

    get appPackage() {
        return 'com.fastor7.varuna.uat';
    }

    get appActivity() {
        return 'com.fastor7.varuna.uat.MainActivity';
    }

    get emailInput() {
        return $('android=new UiSelector().text("Enter email")');
    }

    get passwordInput() {
        return $('android=new UiSelector().text("Enter password")');
    
    }

    get loginButton() {
        return $('android=new UiSelector().text("Log in")');
    }

    get appLogo() {
        return $('//*[@resource-id="com.fastor7.varuna.uat:id/iv_logo"]');
    }

    async openApp() {
        await driver.startActivity(
            this.appPackage,
            this.appActivity
        );

        await this.waitForElement(this.emailInput, 20000);
    }

    async login(email, password) {

    console.log('Entering email...');

    await this.type(this.emailInput, email);

    console.log('Entering password...');

    await this.type(this.passwordInput, password);

    console.log('Clicking Login button...');

    await this.click(this.loginButton);

    console.log('Login button clicked.');
}

}

export default new LoginPage();