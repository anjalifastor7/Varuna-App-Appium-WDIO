import { loginToVaruna, selectOrganization } from '../helpers/auth.js';

describe('Varuna Meetings Module', () => {

    before(async () => {
        await loginToVaruna();
        await selectOrganization('member');
    });

    it('should verify Meetings module', async () => {
        // Your Meetings test steps
    });

});