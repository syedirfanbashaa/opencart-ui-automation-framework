export default class ProductPage {

    constructor(page) {
        this.page = page;
        this.searchProductList = page.locator('.product-thumb');
    }

    async addToCart(productName) {
        // Find the matching product card from search results before clicking Add to Cart.
        const product = this.searchProductList.filter({
            has: this.page.getByRole('link', { name: new RegExp(`^${productName}$`, 'i') }),
        });

        await product.locator('button').first().click();
    }
}
