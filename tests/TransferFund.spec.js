const { test, expect } = require('./base');
const { TransferFundsPage } = require('../pages/TransferFundsPage');

test('User login and transfer funds', async ({ dashboardPage, page }) => {

    // Navigate to Transfer Funds page from dashboard
    await dashboardPage.gotoTransferFunds();

    // Verify Transfer Funds page is loaded
    await expect(page).toHaveTitle('ParaBank | Transfer Funds');

    // Initialize Transfer Funds page object
    const transferFund = new TransferFundsPage(page);

    // Fill transfer amount and account details
    await transferFund.fillTransferForm('100');

    // Submit the transfer request
    await transferFund.Transfer();

    // Verify that the transfer was completed successfully
    await expect(page.locator('text=Transfer Complete!')).toBeVisible();


});
