import BasePage from './base.page.js';
class OrganizationPage extends BasePage {

    // Member Continue Button - Fastor7
    get memberContinueButton() {
        return $('android=new UiSelector().text("Continue").instance(0)');
    }

    // Admin Continue Button
    get adminContinueButton() {
        return $('android=new UiSelector().text("Continue").instance(1)');
    }

    // Owner Continue Button
    get ownerContinueButton() {
        return $('android=new UiSelector().text("Continue").instance(2)');
    }

    // Select Organization Based on Role
    async selectOrganization(role) {

        const organizationButtons = {
            member: this.memberContinueButton,
            admin: this.adminContinueButton,
            owner: this.ownerContinueButton
        };

        const selectedButton = organizationButtons[role?.toLowerCase()];

        if (!selectedButton) {
            throw new Error(`Invalid organization role: ${role}`);
        }

        console.log(`Selecting ${role} organization...`);

        await this.click(selectedButton);

        console.log(`${role} organization selected successfully.`);
    }
}

export default new OrganizationPage();
