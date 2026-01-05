// Import necessary modules and page objects
const { test,expect } = require('../utils/base');
const { TransferFundsPage } = require('../pages/TransferFunds.js');
const { LoginPage } = require('../pages/loginPage.js');
const { validUser } = require('./loginData.json');

// Test case for transferring funds between accounts
test('Fund Transfer between accounts', async ({ homePage, page }) => {
    // Create instances of page objects
    const transferFundsPage = new TransferFundsPage(page); 
    const loginPage = new LoginPage(page);

    // Login with valid user credentials
    await loginPage.login(validUser);

    // Navigate to the transfer funds page
    await homePage.gotoTransferFundsPage();

    // Perform the fund transfer with specified amount and account numbers
    await transferFundsPage.transferFunds('100', '12345', '67890');
});