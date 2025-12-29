const { test, expect } = require('./base');
const { AccountPage } = require('../pages/accountPage');

test('User login and create new account', async ({ dashboardPage, page }) => {

    // Navigate to Open New Account page from dashboard
    await dashboardPage.gotoOpenNewAccount();

    // Verify Open Account page is loaded
    await expect(page).toHaveTitle('ParaBank | Open Account');

    // Initialize Open New Account page object
    const newAccount = new AccountPage(page);

    // Select account type as SAVINGS
    await newAccount.selectAccountType('SAVINGS');

    // Submit the new account form
    await newAccount.submit();

    // Verify that the account was created successfully
    await expect(page.locator('text=Congratulations, your account is now open.')).toBeVisible();

    // Capture the newly created account number
    const newAccountNumber = await newAccount.getNewAccountNumber();
    console.log('New Account Number:', newAccountNumber);

});
