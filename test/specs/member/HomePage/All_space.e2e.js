import { loginAndSelectOrganization } from '../../../Helpers/auth.js';
import NewSpacesPage_A from '../../../POM/Admin/HomePage/new_spaces_A.page.js';


describe('Member - All Spaces', () => {

    before(async () => {
        await loginAndSelectOrganization('member');
    });

    it('should display All Spaces', async () => {

        // Your test steps

    });

});