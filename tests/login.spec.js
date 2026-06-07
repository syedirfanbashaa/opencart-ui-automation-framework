import { test } from '../fixtures/base.fixture';
import LoginPage from '../pages/login-page';
import { verifyToBeVisible } from '../helpers/common-verifications';
import userData from '../testdata/users.json' assert { type: 'json' };

test('Login with valid credentials @smoke', async ({ page }) => {
    // Create the page object used by this test.
    const loginPage = new LoginPage(page);
    const { username, password } = userData.validUsers[0];

    // Login with valid data and verify the user reaches the logged-in state.
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await verifyToBeVisible(loginPage.logoutLink);
})

userData.invalidUsers.forEach(({ username, password }) => {

    test(`Login fails for username:${username}, password:${password} @regression`, async ({ page }) => {
        const loginPage = new LoginPage(page);

        // Each invalid user from test data should show the same login error.
        await loginPage.goToLoginPage();
        await loginPage.login(username, password);
        await verifyToBeVisible(loginPage.loginFailedMessage);
    })

})

