import { test, expect } from '@playwright/test'
import LoginPage from '../pages/login-page';
import { verifyToBeVisible } from '../helpers/common-verifications';
import userData from '../testdata/users.json' assert { type: 'json'};


test('Login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const { username, password } = userData.validUsers[0];
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await verifyToBeVisible(loginPage.logoutLink);
})

userData.invalidUsers.forEach(({ username, password }) => {

    test(`Login fails for username:${username}, password:${password}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goToLoginPage();
        await loginPage.login(username, password);
        await verifyToBeVisible(loginPage.loginFailedMessage);
    })

})

