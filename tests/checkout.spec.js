import { test, expect } from '../fixtures/base.fixture';
import LoginPage from '../pages/login-page';
import HomePage from '../pages/home-page';
import ProductPage from '../pages/product-page';
import CartPage from '../pages/cart-page';
import CheckoutPage from '../pages/checkout-page';
import checkoutAddresses from '../testdata/checkout-addresses.json' assert { type: 'json' };
import { PRODUCTS } from '../testdata/products.js';
import userData from '../testdata/users.json' assert { type: 'json' };

test('Complete checkout flow as registered user @regression', async ({ page }) => {
    // Page objects keep locators and actions out of the test body.
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const { username, password } = userData.validUsers[0];

    // Registered checkout starts after successful login.
    await loginPage.goToLoginPage();
    await loginPage.login(username, password);
    await expect(loginPage.logoutLink).toBeVisible();

    // Clear mini cart to start fresh
    await cartPage.clearMiniCart();
    
    // Navigate to home page
    await homePage.open();

    // Search and add product to cart
    await homePage.searchProduct(PRODUCTS.MACBOOK);
    await productPage.addToCart(PRODUCTS.MACBOOK);

    // Verify item is in cart
    await expect(homePage.cartButton).toContainText('1 item(s) ');

    // Open checkout from mini cart
    await cartPage.openCheckoutFromMiniCart();

    // Fill billing address
    await checkoutPage.fillBillingNewAddress(checkoutAddresses.billingAddress);
    await checkoutPage.continueBillingDetails();

    // Accept terms and conditions
    await checkoutPage.selectPaymentMethod();
    await checkoutPage.acceptTermsAndConditionsCheckbox();
    await checkoutPage.continuePaymentMethod();

    // Wait for loading to complete
    await expect(checkoutPage.dataLoadingText).not.toBeVisible();

    // Click confirm order
    await checkoutPage.clickConfirmButton();

    // Verify order placed successfully
    await expect(checkoutPage.orderPlaceMessage).toBeVisible();
});

test('Attempt checkout without login @regression', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Add a product as a guest user.
    await homePage.open();
    await homePage.searchProduct(PRODUCTS.IPHONE);
    await productPage.addToCart(PRODUCTS.IPHONE);

    // Verify item is in cart
    await expect(homePage.cartButton).toContainText('1 item(s) ');

    // Try to open checkout from mini cart
    await cartPage.openCheckoutFromMiniCart();

    // Guest checkout should show account/login options instead of placing an order directly.
    await expect(checkoutPage.returningCustomerHeading).toBeVisible();
    await expect(checkoutPage.guestCheckoutRadioBtn).toBeVisible();
});
