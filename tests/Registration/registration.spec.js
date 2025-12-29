const { test, expect } = require('../base');
const { RegistrationPage } = require('../../pages/registrationPage');
const userData = require('./userData.json');

test('User should be able to register successfully', async ({ homePage, page }) => {

    // Navigate to the registration page using homePage fixture
    await homePage.gotoRegistrationPage();

    // Verify that the registration page has loaded by checking the page title
    await expect(page).toHaveTitle('ParaBank | Register for Free Online Account Access',{timeout:5000});

    // Create an instance of RegistrationPage 
    const registration = new RegistrationPage(page);

    // Fill the registration form using valid user data from the JSON file
    await registration.fillRegistrationForm(userData.validUser);

    // Submit the registration form
    await registration.submitRegistrationForm();

    // Verify that the registration successfully completed
    await expect(page.locator('text=Your account was created successfully. You are now logged in.')).toBeVisible();
});
