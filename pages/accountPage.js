const { expect } = require('@playwright/test');

exports.AccountPage = class AccountPage {

    constructor(page) {
        this.page = page;
        this.accountTypeDropdown = page.locator('#type');
        this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
        this.accountNumber = page.locator('#newAccountId');

    }

    async selectAccountType(accountType) {
        await this.accountTypeDropdown.selectOption(accountType);

    }
    async submit() {
        await this.openAccountButton.click();
    }

    async getNewAccountNumber() {
        await this.accountNumber.waitFor(); 
        return await this.accountNumber.textContent();
    }

   
    };
