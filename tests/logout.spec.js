const { test,expect } = require('../utils/base');
const {logout} = require('../pages/logout.js');
const { LoginPage } = require('../pages/loginPage.js');
const { validUser } = require('./loginData.json');

// Test case to verify that a user can log out successfully
test('user logs out successfully', async ({ homePage, page }) => {
    // Create instances of logout and login page objects
    const logoutPage = new logout(page);
    const loginPage = new LoginPage(page);
     
    // log in with valid credentials
    await loginPage.login(validUser);
    // perform the logout action
    await logoutPage.logout();
    // confirming logout
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
});