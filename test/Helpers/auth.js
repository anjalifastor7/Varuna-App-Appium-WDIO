import LoginPage from '../POM/login.page.js';
import OrganizationPage from '../POM/organization.page.js';

export async function loginToVaruna() {

    await LoginPage.openApp();

    await LoginPage.login(
        process.env.VARUNA_EMAIL,
        process.env.VARUNA_PASSWORD
    );
}

export async function selectOrganization(role) {

    const organizations = {
        member: process.env.VARUNA_ORG_MEMBER,
        admin: process.env.VARUNA_ORG_ADMIN,
        owner: process.env.VARUNA_ORG_OWNER
    };

    const organization = organizations[role];

    if (!organization) {
        throw new Error(`Invalid organization role: ${role}`);
    }

    await OrganizationPage.selectOrganization(organization);
}