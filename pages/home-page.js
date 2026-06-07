export default class HomePage {

  constructor(page) {
    this.page = page;
    this.logoImg = page.locator("#logo");
    this.desktopsLink = page.getByRole('link', { name: 'Desktops' });
    this.searchEditBox = page.getByPlaceholder('Search');
    this.serachEditBox = this.searchEditBox;
    this.searchIcon = page.locator('.btn-default');
    this.cartButton = page.locator('div#cart');
  }

  async open() {
    // Open the application using baseURL from playwright.config.js.
    await this.page.goto('', { waitUntil: 'domcontentloaded' });
  }

  async searchProduct(productName) {
    // Search from the header search box.
    await this.searchEditBox.fill(productName);
    await this.searchIcon.click();
  }

  async openCart() {
    await this.cartButton.click();
  }
}
