const { test, expect } = require('./base');
const user = require('../tests/login/users.json');


test('User login and logout', async ({ dashboardPage, page }) => {

    // Click on Logout button
    await dashboardPage.logout();

    //verify that the user is logged out successfully
    await expect(page).toHaveTitle('ParaBank | Welcome | Online Banking');

});
