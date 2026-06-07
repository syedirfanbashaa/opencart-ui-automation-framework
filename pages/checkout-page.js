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
        this.billingContinueBtn = page.locator('#button-payment-address');
        this.deliveryDetailsPanel = page.locator('#collapse-shipping-address');
        this.deliveryDetailsContinueBtn = page.locator('#button-shipping-address');
        this.deliveryMethodPanel = page.locator('#collapse-shipping-method');
        this.deliveryMethodContinueBtn = page.locator('#button-shipping-method');
        this.paymentMethodContinueBtn = page.locator('#button-payment-method');
        this.visibleCheckoutContinueBtn = page.locator('input[value="Continue"]:visible, button:has-text("Continue"):visible').last();
        this.bankTransferRadioBtn = page.getByRole('radio', { name: 'Bank Transfer' });
        this.agreeTermsChkBox = page.locator("input[name='agree']");
        this.confirmBtn = page.getByRole('button', { name: 'Confirm Order' });
        this.dataLoadingText = page.locator("input[value='Loading...']");
        //this.checkoutHeading = page.getByRole('heading', { name: 'Checkout' });
        this.checkoutHeading = page.getByRole('heading', { name: 'Step 1: Checkout Options' })
        this.orderPlaceMessage = page.getByRole('heading', { name: 'Your order has been placed!' });
        this.returningCustomerHeading = page.getByRole('heading', { name: 'Returning Customer' });
        this.guestCheckoutRadioBtn = page.getByRole('radio', { name: 'Guest Checkout' });
    }

    async fillBillingNewAddress({ firstName, lastName, company, address1, address2, city, postCode, country, state }) {
        // Fill billing address from JSON test data.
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
    }

    async setBillingNewAddress(firstName, lastName, company, address1, address2, city, postCode, country, state) {
        await this.fillBillingNewAddress({ firstName, lastName, company, address1, address2, city, postCode, country, state });
        await this.clickContinueButton();
    }

    async clickContinueButton() {
        await this.continueBtn.click();
    }

    async clickCheckoutStepContinue(preferredButton) {
        // OpenCart checkout uses accordion panels; use the specific button when visible.
        if (await preferredButton.isVisible({ timeout: 5000 }).catch(() => false)) {
            await preferredButton.click({ force: true });
            return;
        }

        // Fallback for panels where the active Continue button changes dynamically.
        await this.visibleCheckoutContinueBtn.click();
    }

    async continueBillingDetails() {
        await this.clickCheckoutStepContinue(this.billingContinueBtn);
    }

    async continueDeliveryDetails() {
        await this.clickCheckoutStepContinue(this.deliveryDetailsContinueBtn);
    }

    async continueDeliveryMethod() {
        await this.clickCheckoutStepContinue(this.deliveryMethodContinueBtn);
    }

    async continueDeliveryDetailsIfAvailable() {
        if (await this.deliveryDetailsPanel.isVisible({ timeout: 3000 }).catch(() => false)) {
            await this.continueDeliveryDetails();
        }
    }

    async continueDeliveryMethodIfAvailable() {
        if (await this.deliveryMethodPanel.isVisible({ timeout: 3000 }).catch(() => false)) {
            await this.continueDeliveryMethod();
        }
    }

    async continueToPaymentMethod() {
        // Advance through optional delivery steps until the payment agreement checkbox appears.
        for (let attempt = 0; attempt < 4; attempt++) {
            if (await this.agreeTermsChkBox.isVisible({ timeout: 2000 }).catch(() => false)) {
                return;
            }

            await this.visibleCheckoutContinueBtn.click({ force: true });
        }

        throw new Error('Payment method step was not displayed before checkout continue attempts finished.');
    }

    async continuePaymentMethod() {
        await this.visibleCheckoutContinueBtn.click({ force: true });
    }

    async selectPaymentMethod() {
        await this.bankTransferRadioBtn.check();
    }

    async acceptTermsAndConditionsCheckbox() {
        await this.agreeTermsChkBox.check();
    }

    // async acceptTermsAndCondtionsCheckbox() {
    //     // Backward-compatible method kept for older tests with the previous typo.
    //     await this.acceptTermsAndConditionsCheckbox();
    // }

    async clickConfirmButton() {
        await this.confirmBtn.click();
    }
}
