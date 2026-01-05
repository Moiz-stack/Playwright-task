const { expect } = require("@playwright/test");

class OpenNewAccountPage {
    constructor(page) {
        this.page = page;
        this.OpenNewAccountPageLink = page.getByRole('link', { name: 'Open New Account' });
        // this.selectAccountType = page.locator('#type');
        this.accountTypeDropdown = page.locator('#openAccountForm select#type');
        // this.openNewAccountButton = page.getByRole('button', { name: 'Open New Account' });
    this.openNewAccountButton = page.locator('input[value="Open New Account"]');

    }
    async gotoOpenNewAccountPage() {

        this.OpenNewAccountPageLink.click();
        await expect(this.page).toHaveURL('https://parabank.parasoft.com/parabank/openaccount.htm');
    }
    async accountCreation() {
     await this.accountTypeDropdown.selectOption({ value: '1' });
      await this.openNewAccountButton.click();
       await expect(this.page.getByText('Congratulations, your account is now open.')).toBeVisible();
    }
    async captureNewAccountNumber() {
    const accountNumber = await this.page.locator('#newAccountId').innerText();
     if(accountNumber == ' '){ {
        throw new Error('Account number not found!');
        } 
}
   const assignedAccountNumber = accountNumber.trim();
   console.log('New Account Number:', assignedAccountNumber);  
    return assignedAccountNumber;
}
}
module.exports = { OpenNewAccountPage };