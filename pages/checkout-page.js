// Used in:

// TC-05 (Checkout flow)

// TC-06 (Checkout without login)

// Handles:

// Billing details

// Shipping details

// Confirm order

// Validation messages
export default class CheckoutPage {
    constructor(page) {
        this.page = page;
        this.newAddressRadBtn = page.getByRole('radio', { name: new RegExp('^I want to use a new address$', 'i') });
        this.firstNameEdtBox = page.getByPlaceholder('First Name');
        this.lastNameEdtBox = page.getByPlaceholder('Last Name');
        this.companyEdtBox = page.getByPlaceholder('Company');
        this.address1EdtBox = page.getByPlaceholder('Address 1');
        this.address2EdtBox = page.getByPlaceholder('Address 2');
        this.cityEdtBox = page.getByPlaceholder('City');
        this.postCodeEdtBox = page.getByPlaceholder('Post Code');
        this.countryDropDown = page.locator('#input-payment-country');
        this.stateDropDown = page.locator('#input-payment-zone');
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
        this.agreeTermsChkBox = page.locator("input[name='agree']");
        this.confirmBtn = page.getByRole('button', { name: 'Confirm Order' });
        this.dataLoadingText = page.locator("input[value='Loading...']");
        this.orderPlaceMessage = page.getByRole('heading', { name: 'Your order has been placed!' });
    }

    async setBillingNewAddress(firstName, lastName, company, address1, address2, city, postCode, country, state) {
        await this.newAddressRadBtn.check();
        await this.firstNameEdtBox.fill(firstName);
        await this.lastNameEdtBox.fill(lastName);
        await this.companyEdtBox.fill(company);
        await this.address1EdtBox.fill(address1);
        await this.address2EdtBox.fill(address2);
        await this.cityEdtBox.fill(city);
        await this.postCodeEdtBox.fill(postCode);
        await this.countryDropDown.selectOption({ label: country });
        await this.stateDropDown.selectOption({ label: state });
        await this.continueBtn.click();
    }
    async clickContinueButton() {
        await this.continueBtn.click();
    }

    async acceptTermsAndCondtionsCheckbox(){
        await this.agreeTermsChkBox.check();
    }

    async clickConfirmButton(){
        await this.confirmBtn.click();
    }
}