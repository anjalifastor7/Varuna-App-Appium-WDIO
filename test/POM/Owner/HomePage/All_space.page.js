import BasePage from '../../base.page.js';
class AllSpacePage_O extends BasePage {

    // Locators
    // get allSpacesTitle() {
    //     return $('YOUR_ALL_SPACES_TITLE_LOCATOR');
    // }
    async verifyAllSpacesPage2() {
    return await this.isDisplayed(this.allSpacesTitle);
   }

    // get createSpaceButton() {
    //     return $('YOUR_CREATE_SPACE_LOCATOR');
    // }

    // // Actions
    // async verifyAllSpacesPage() {
    //     return await this.isDisplayed(this.allSpacesTitle);
    // }

    // async clickCreateSpace() {
    //     await this.click(this.createSpaceButton);
    // }
}

export default new AllSpacePage_O();