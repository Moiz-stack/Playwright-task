const { expect } = require('@playwright/test');

exports.DashboardPage = class DashboardPage {

    constructor(page) {
        this.page = page;
        this.openNewAccountLink = page.locator('a:has-text("Open New Account")');
        this.transferFundsLink = page.locator('a:has-text("Transfer Funds")');

    }

    async gotoOpenNewAccount() {
        await this.openNewAccountLink.click();
    }

    async gotoTransferFunds() {
        await this.transferFundsLink.click();
    }

};
