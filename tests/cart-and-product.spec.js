import { test, expect } from '../fixtures/base.fixture';
import LoginPage from '../pages/login-page';
import HomePage from '../pages/home-page';
import ProductPage from '../pages/product-page';
import CartPage from '../pages/cart-page';
import CheckoutPage from '../pages/checkout-page';
import { verifyPageTitle } from '../helpers/common-verifications';
import { PRODUCTS } from '../testdata/products';
import userData from '../testdata/users.json' assert { type: 'json' };

test('Search product and add to cart @smoke', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // Search for a product, add it to the mini cart, and verify it appears there.
    await homePage.open();
    await verifyPageTitle(page, 'Your Store');
    await homePage.searchProduct(PRODUCTS.IPHONE);
    await productPage.addToCart(PRODUCTS.IPHONE);
    await cartPage.openMiniCart();
    await expect(cartPage.cartItems).toContainText(PRODUCTS.IPHONE);

})

test('should start checkout flow successfully for registered user @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const { username, password } = userData.validUsers[0];

    // Login first because this scenario validates checkout access for a registered user.
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await expect(loginPage.logoutLink).toBeVisible();

    // Start from an empty cart so previous demo-site state does not affect the test.
    await cartPage.clearMiniCart();
    await homePage.open();
    await homePage.searchProduct(PRODUCTS.MACBOOK);
    await productPage.addToCart(PRODUCTS.MACBOOK);
    await expect(homePage.cartButton).toContainText('1 item(s) ');

    // This test only verifies that checkout starts; full order placement is in checkout.spec.js.
    await cartPage.openCheckoutFromMiniCart();
    await expect(checkoutPage.checkoutHeading).toBeVisible();
});
