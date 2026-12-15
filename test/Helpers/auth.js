import LoginPage from '../POM/login.page.js';
import OrganizationPage from '../POM/organization.page.js';

// Login to Varuna
export async function loginToVaruna() {

    const email = process.env.VARUNA_EMAIL;
    const password = process.env.VARUNA_PASSWORD;

    if (!email || !password) {
        throw new Error(
            'VARUNA_EMAIL or VARUNA_PASSWORD is missing in .env file'
        );
    }

    console.log('Opening Varuna application...');

    await LoginPage.openApp();

    console.log('Logging in to Varuna...');

    await LoginPage.login(email, password);

    console.log('Login submitted successfully.');
}


// Select Organization based on User Role
export async function selectOrganization(role) {

    const validRoles = ['member', 'admin', 'owner'];

    const selectedRole = role?.toLowerCase();

    if (!validRoles.includes(selectedRole)) {
        throw new Error(`Invalid organization role: ${role}`);
    }

    console.log(`Selecting ${selectedRole} organization...`);

    await OrganizationPage.selectOrganization(selectedRole);

    console.log(`${selectedRole} organization selected successfully.`);
}


// Complete Login and Organization Selection
export async function loginAndSelectOrganization(role) {

    await loginToVaruna();

    await selectOrganization(role);

    console.log(`Varuna login completed for ${role}.`);
}
