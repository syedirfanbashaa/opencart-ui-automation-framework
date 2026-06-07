export default class AccountPage {
    constructor(page) {
        this.page = page;
        this.myAccountMenu = page.locator("//span[text()='My Account']");
        this.logoutLink = page.getByRole('link', { name: 'Logout' });
        this.logoutSuccessHeading = page.getByRole('heading', { name: 'Account', exact: true });
        this.logoutSuccessMessage = page.getByText('You have been logged off your account.');
        this.continueButton = page.getByRole('link', { name: 'Continue' });
    }

    async openMyAccountMenu() {
        await this.myAccountMenu.click();
    }

    async logout() {
        // Logout can appear directly or inside the My Account dropdown depending on current page.
        if (!(await this.logoutLink.first().isVisible())) {
            await this.openMyAccountMenu();
        }

        await this.logoutLink.first().click();
    }
}
