const { test,expect } = require('../utils/base');
const { OpenNewAccountPage } = require('../pages/NewAccount.js');
const { LoginPage } = require('../pages/loginPage.js');
const { validUser } = require('./loginData.json');

// Test case to verify new account creation functionality
test('New Account Creation', async ({ homePage, page }) => {
    // Create instances of new account and login page objects
    const newAccountPage = new OpenNewAccountPage(page);
    const loginPage = new LoginPage(page);
     
    // Log in with valid credentials first
    await loginPage.login(validUser);
       
    // Navigate to the open new account page
    await newAccountPage.gotoOpenNewAccountPage();
    // Perform the account creation process
    await newAccountPage.accountCreation();
});