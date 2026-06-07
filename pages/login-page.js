export default class LoginPage {
    constructor(page) {
        this.page = page;
        this.myAccountList = page.locator("//span[text()='My Account']");
        this.loginLink = page.getByRole('link', { name: 'Login' });
        this.emailEditBox = page.getByPlaceholder('E-Mail Address');
        this.passwordEditBox = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.loginFailedMessage = page.getByText(' Warning: No match for E-Mail Address and/or Password.');
    }

    async open() {
        // domcontentloaded is faster and more stable than waiting for all demo-site assets.
        await this.page.goto('', { waitUntil: 'domcontentloaded' });
    }

    async openMyAccountMenu() {
        await this.myAccountList.click();
    }
    async navigateToLogin() {
        await this.loginLink.click();
    }

    async goToLoginPage() {
        // Open the storefront and use the header menu to reach the login page.
        await this.open();
        await this.openMyAccountMenu();
        await this.navigateToLogin();
    }
    async login(username, password) {
        await this.emailEditBox.fill(username);
        await this.passwordEditBox.fill(password);
        await this.loginButton.click();
    }

}
