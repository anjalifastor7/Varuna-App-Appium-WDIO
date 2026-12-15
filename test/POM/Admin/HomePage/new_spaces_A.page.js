import BasePage from '../../base.page.js';
class NewSpacesPage_A extends BasePage {

    // Locators
    // get allSpacesTitle() {
    //     return $('android=new UiSelector().text("Spaces")');
    // }
    

    get ClickOnNewSpaceButton() {
        return $('android=new UiSelector().text("New Space")');
    }

    get createNewSpace() {
        return $('android=new UiSelector().text("Enter Space")');
    }

    // Actions
    async verifyAllSpacesPage() {
        return await this.isDisplayed(this.allSpacesTitle);
    }

    async clickCreateSpace() {
        await this.click(this.createSpaceButton);
    }
    async enterSpaceName(spaceName) {
        await this.setValue(this.createNewSpace, spaceName);
    }

}

export default new NewSpacesPage_A();