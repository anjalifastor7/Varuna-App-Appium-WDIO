import BasePage from './base.page.js';

class OrganizationPage extends BasePage {

    // Member Continue Button
    get memberContinueButton() {
        return $('YOUR_MEMBER_BUTTON_LOCATOR');
    }

    // Admin Continue Button
    get adminContinueButton() {
        return $('YOUR_ADMIN_BUTTON_LOCATOR');
    }

    // Owner Continue Button
    get ownerContinueButton() {
        return $('YOUR_OWNER_BUTTON_LOCATOR');
    }


    // Click Member Continue
    async selectMemberOrganization() {
        await this.click(this.memberContinueButton);
    }

    // Click Admin Continue
    async selectAdminOrganization() {
        await this.click(this.adminContinueButton);
    }

    // Click Owner Continue
    async selectOwnerOrganization() {
        await this.click(this.ownerContinueButton);
    }

}

export default new OrganizationPage();