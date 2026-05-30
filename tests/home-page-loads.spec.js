import test from '@playwright/test';
import HomePage from '../pages/home-page';
import {
    verifyPageTitle,
    verifyToBeVisible,
    verifyToBeEditable
} from '../helpers/common-verifications';


test('Verify Home Page Loads Successfully', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();
    await verifyPageTitle(page, 'Your Store');
    await verifyToBeVisible(homePage.logoImg);
    await verifyToBeVisible(homePage.desktopsLink);
    await verifyToBeEditable(homePage.serachEditBox);
    await verifyToBeVisible(homePage.searchIcon);

})