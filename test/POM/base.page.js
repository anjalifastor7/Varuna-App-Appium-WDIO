class BasePage {
    async waitForElement(element, timeout = 20000) {
        await element.waitForDisplayed({ timeout });
        return element;
    }

    async click(element, timeout = 20000) {
        const target = await this.waitForElement(element, timeout);
        await target.click();
    }

    async type(element, value, timeout = 20000) {
        const target = await this.waitForElement(element, timeout);

        await target.click();
        await target.clearValue();
        await target.setValue(value);
    }

    async getText(element, timeout = 20000) {
        const target = await this.waitForElement(element, timeout);
        return target.getText();
    }

    async isDisplayed(element, timeout = 20000) {
        try {
            await element.waitForDisplayed({ timeout });
            return true;
        } catch {
            return false;
        }
    }

    async goBack() {
        await driver.back();
    }
}

export default BasePage;