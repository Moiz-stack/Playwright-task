const { test, expect } = require('./base');
const user = require('../tests/login/users.json');
const { DashboardPage } = require('../pages/DashboardPage');
const { AccountPage } = require('../pages/accountPage');

test('User login and create new account', async ({ homePage, page }) => {

    // Login with valid user credentials
    await homePage.login(user.validUser);

    // Initialize Dashboard page object
    const dashboardPage = new DashboardPage(page);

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

    // Capture the newly created account number
    const newAccountNumber = await newAccount.getNewAccountNumber();
    console.log('New Account Number:', newAccountNumber);

});
