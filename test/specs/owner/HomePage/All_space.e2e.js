import { loginAndSelectOrganization } from '../../../Helpers/auth.js';

describe('Member - All Spaces', () => {

    before(async () => {
        await loginAndSelectOrganization('owner');
    });

    it('should display All Spaces', async () => {

    const isVisible = await NewSpacesPage_A.verifyAllSpacesPage();

    expect(isVisible).toBe(true);

        // Your test steps

    });

});