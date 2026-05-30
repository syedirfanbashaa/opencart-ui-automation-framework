// Used in:
// TC-04 (Add to cart)
// TC-07 (Update cart quantity – partially)
// Handles:
// Product title
// Add to cart button
// Success message

export default class ProductPage {

    constructor(page) {
        this.page = page;
        this.searchProductList = page.locator('.product-thumb');
        this.cartItems=page.locator('.table-striped');
        this.checkoutBtn=page.locator('p.text-right').getByRole('link',{name:/Checkout/i});
        
    }

    async addToCart(productName) {
        const product =  this.searchProductList.filter({
            has: this.page.getByRole('link', { name: new RegExp(`^${productName}$`, 'i') }),
        });

          await product.locator('button').first().click();
    }

    async openCheckout(){
        await this.checkoutBtn.click();
    }

}