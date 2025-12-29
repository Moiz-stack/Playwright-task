const { verify } = require('node:crypto');
const { test, expect } = require('../base');
const user = require('./users.json');

test('User login with valid credentials', async ({ homePage, page }) => {

    await homePage.login(user.validUser);
    // verify that the user is logged in successfully
    await expect(page).toHaveTitle('ParaBank | Accounts Overview');

});
    

test('User login with invalid credentials', async ({ homePage, page }) => {

    await homePage.login(user.invalidUser);
    //Verify that the error message is displayed for invalid login
    await expect(page.locator('text=The username and password could not be verified.')).toBeVisible();

    
});
