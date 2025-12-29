const { expect } = require('@playwright/test');

exports.TransferFundsPage = class TransferFundsPage {

    constructor(page) {
        this.page = page;
        this.transferAmountInput = page.locator('#amount');
        this.fromAccountDropdown = page.locator('#fromAccountId');
        this.toAccountDropdown = page.locator('#toAccountId');
        this.transferButton = page.getByRole('button', { name: 'Transfer' });
    }

    async fillTransferForm(amount) {
        await this.transferAmountInput.fill(amount);
        await this.fromAccountDropdown.selectOption({ index: 0 });
        await this.toAccountDropdown.selectOption({ index: 1 });
    }

    async Transfer() {
        await this.transferButton.click();  
    }

};
