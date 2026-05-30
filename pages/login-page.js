// Used in:
// TC-02 (Valid login)
// TC-03 (Invalid login)
// Handles:
// Email input
// Pasword input
// Login button
// Login error message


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
        await this.page.goto('');
    }

    async openMyAccountMenu() {
        await this.myAccountList.click();
    }
    async navigateToLogin() {
        await this.loginLink.click();
    }

    async goToLoginPage() {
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
