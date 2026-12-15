import BasePage from '../../base.page.js';
class IndividualsSpacesPage_A extends BasePage {

    // Locators
    get allSpacesTitle() {
        return $('YOUR_ALL_SPACES_TITLE_LOCATOR');
    }

    get createSpaceButton() {
        return $('YOUR_CREATE_SPACE_LOCATOR');
    }

    // Actions
    async verifyAllSpacesPage() {
        return await this.isDisplayed(this.allSpacesTitle);
    }

    async clickCreateSpace() {
        await this.click(this.createSpaceButton);
    }
}

export default new IndividualsSpacesPage_A();