// TC-01 (Home page loads)


// TC-04 (Search product)

// Handles:

// Open home page

// Search input & search button

// Main navigation menu items


export default class HomePage {

  constructor(page) {
    this.page = page;
    this.logoImg = page.locator("#logo");
    this.desktopsLink = page.getByRole('link', { name: 'Desktops' });
    this.serachEditBox = page.getByPlaceholder('Search');
    this.searchIcon = page.locator('.btn-default');
    this.cartButton = page.locator('div#cart');
    // this.cartButton = page.locator('span#cart-total');
    
  }

  async open() {
    await this.page.goto('',{ waitUntil: 'load' });
  }

  async searchProduct(productName) {
    await this.serachEditBox.fill(productName);
    await this.searchIcon.click();
  }
  async openCart() {
    await this.cartButton.click();
  }

  
}