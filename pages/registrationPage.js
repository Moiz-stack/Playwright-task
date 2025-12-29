const { expect } = require('@playwright/test');

exports.RegistrationPage = class RegistrationPage {

    constructor(page) {
        this.page = page;
        this.firstName = page.locator('input[id="customer.firstName"]');
        this.lastName = page.locator('input[id="customer.lastName"]');
        this.address = page.locator('input[id="customer.address.street"]');
        this.city = page.locator('input[id="customer.address.city"]');
        this.state = page.locator('input[id="customer.address.state"]');
        this.zipCode = page.locator('input[id="customer.address.zipCode"]');
        this.phoneNo = page.locator('input[id="customer.phoneNumber"]');
        this.SSN = page.locator('input[id="customer.ssn"]');
        this.username = page.locator('input[id="customer.username"]');
        this.password = page.locator('input[id="customer.password"]');
        this.confirmPassword = page.locator('input[id="repeatedPassword"]');

        this.registerButton = page.getByRole('button', { name: 'Register' });
        
    }

    async fillRegistrationForm(user){
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.address.fill(user.address);
        await this.city.fill(user.city);
        await this.state.fill(user.state);
        await this.zipCode.fill(user.zipCode);
        await this.phoneNo.fill(user.phoneNo);
        await this.SSN.fill(user.ssn);
        await this.username.fill(user.username);
        await this.password.fill(user.password);
        await this.confirmPassword.fill(user.confirmPassword);
    }

    async submitRegistrationForm() {
    await this.registerButton.click();
    }

    


};
