import { test, expect } from '../fixtures/base.fixture';
import LoginPage from '../pages/login-page';
import AccountPage from '../pages/account-page';
import userData from '../testdata/users.json' assert { type: 'json' };

test('Logout from application @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const accountPage = new AccountPage(page);
    const { username, password } = userData.validUsers[0];

    // Logout requires an authenticated user, so login first.
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await expect(loginPage.logoutLink).toBeVisible();

    // Perform logout from account menu and verify the confirmation page.
    await accountPage.logout();

    await expect(accountPage.logoutSuccessHeading).toBeVisible();
    await expect(accountPage.logoutSuccessMessage).toBeVisible();
    await expect(accountPage.continueButton).toBeVisible();
});
