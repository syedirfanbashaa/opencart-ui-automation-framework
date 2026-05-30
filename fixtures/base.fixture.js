import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { userData } from '../testdata/userData';


// Extend base test
export const test = base.extend({

    loggedInPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);
        const { username, password } = userData.validUsers[0];


    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await verifyToBeVisible(loginPage.logoutLink); 

        // Provide logged-in page to test
        await use(page);

    }

});

export const expect = test.expect;
