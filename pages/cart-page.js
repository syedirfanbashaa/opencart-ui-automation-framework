export default class CartPage {
    constructor(page) {
        this.page = page;
        this.cartButton = page.locator('div#cart');
        this.cartItems = page.locator('.table-striped');
        this.removeCartItemButtons = page.locator('.btn-danger');
        this.checkoutButton = page.locator('p.text-right').getByRole('link', { name: /Checkout/i });
    }

    async openMiniCart() {
        await this.cartButton.click();
    }

    async clearMiniCart() {
        // Remove all existing mini-cart items to avoid state leaking between tests.
        await this.openMiniCart();
        const count = await this.removeCartItemButtons.count();

        for (let i = 0; i < count; i++) {
            await this.removeCartItemButtons.first().click();
        }
    }

    async openCheckoutFromMiniCart() {
        // Checkout link is available inside the mini-cart dropdown after opening it.
        await this.openMiniCart();
        await this.checkoutButton.click();
    }
}
