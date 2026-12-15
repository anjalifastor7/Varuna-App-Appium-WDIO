import { loginAndSelectOrganization } from '../../../Helpers/auth.js';

describe('Member - All Spaces', () => {

    before(async () => {
        await loginAndSelectOrganization('owner');
    });

    it('should display All Spaces', async () => {

        // Your test steps

    });

});