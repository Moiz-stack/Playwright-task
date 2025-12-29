const { test, expect } = require('../base');
const user = require('./users.json');

test('User login with valid credentials', async ({ homePage, page }) => {

    await homePage.login(user.validUser);
    
});

test('User login with invalid credentials', async ({ homePage, page }) => {

    await homePage.login(user.invalidUser);
    
});
