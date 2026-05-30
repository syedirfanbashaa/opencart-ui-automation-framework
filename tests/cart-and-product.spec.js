import {test, expect, request } from '@playwright/test';
import HomePage  from "../pages/home-page";
import LoginPage  from "../pages/login-page";
import ProductPage from '../pages/product-page';
import CheckoutPage from '../pages/checkout-page';
import  {verifyPageTitle, verifyToBeVisible} from '../helpers/common-verifications';
import { PRODUCTS } from '../testdata/products';
import userData from '../testdata/users.json' assert { type: 'json'};


test('Search product and add to cart', async ({page})=>{
    const homePage = new HomePage(page);
    await homePage.open();
    await verifyPageTitle(page, 'Your Store');
    await homePage.searchProduct(PRODUCTS.IPHONE);
    const productPage = new ProductPage(page);
    await productPage.addToCart(PRODUCTS.IPHONE);
    await homePage.openCart();
    await expect(productPage.cartItems).toContainText(PRODUCTS.IPHONE)

})

test.only('should complete checkout flow successfully for registered user', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const { username, password } = userData.validUsers[0];
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await verifyToBeVisible(loginPage.logoutLink);
    // reuse login code using fixtures
     const homePage = new HomePage(page);
    await homePage.openCart();
 //await page.pause();
const removeButtons = page.locator('.btn-danger');

const count = await removeButtons.count();

for (let i = 0; i < count; i++) {
  await removeButtons.first().click();
 
}
    await homePage.searchProduct(PRODUCTS.MACBOOK);
    const productPage = new ProductPage(page);
    await productPage.addToCart(PRODUCTS.MACBOOK);
    await expect(homePage.cartButton).toContainText('1 item(s) ');
    await homePage.openCart();
    await productPage.openCheckout();
    const checkoutPage = new CheckoutPage(page);
    
    await checkoutPage.setBillingNewAddress('firstName','lastName', 'company', 'address1', 'address2', 'city', '516001', 'India', 'Andhra Pradesh');
    await checkoutPage.clickContinueButton();
    //await page.pause();
    await checkoutPage.acceptTermsAndCondtionsCheckbox();
    await checkoutPage.clickContinueButton();
    await expect(checkoutPage.dataLoadingText).not.toBeVisible();
    await checkoutPage.clickConfirmButton();
    await expect(checkoutPage.orderPlaceMessage).toBeVisible();

    
    await page.pause();
});
