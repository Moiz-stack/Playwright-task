const { test, expect } = require('./base');
const user = require('../tests/login/users.json');
const { DashboardPage } = require('../pages/DashboardPage');
const { TransferFundsPage } = require('../pages/TransferFundsPage');

test('User login and transfer funds', async ({ homePage, page }) => {

    // Login with valid user credentials
    await homePage.login(user.validUser);

    // Initialize Dashboard page object
    const dashboardPage = new DashboardPage(page);

    // Navigate to Transfer Funds page from dashboard
    await dashboardPage.gotoTransferFunds();

    // Verify Transfer Funds page is loaded
    await expect(page).toHaveTitle('ParaBank | Transfer Funds');

    // Initialize Transfer Funds page object
    const transferFund = new TransferFundsPage(page);

    // Fill transfer amount and account details
    await transferFund.fillTransferForm('100', '16674', '16785');

    // Submit the transfer request
    await transferFund.Transfer();

});
