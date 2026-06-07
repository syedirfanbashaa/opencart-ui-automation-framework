import { test } from '../fixtures/base.fixture';
import HomePage from '../pages/home-page';
import {
    verifyPageTitle,
    verifyToBeVisible,
    verifyToBeEditable
} from '../helpers/common-verifications';


test('Verify Home Page Loads Successfully @smoke', async ({ page }) => {
    const homePage = new HomePage(page);

    // Validate key home page elements that prove the storefront loaded correctly.
    await homePage.open();
    await verifyPageTitle(page, 'Your Store');
    await verifyToBeVisible(homePage.logoImg);
    await verifyToBeVisible(homePage.desktopsLink);
    await verifyToBeEditable(homePage.searchEditBox);
    await verifyToBeVisible(homePage.searchIcon);

})
