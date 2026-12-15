import { loginAndSelectOrganization } from '../../../Helpers/auth.js';

describe('Member - All Spaces', () => {

    before(async () => {
        await loginAndSelectOrganization('member');
    });

    it('should display All Spaces', async () => {

        // Your test steps

    });

});