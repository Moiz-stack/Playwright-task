// Import test utilities (expect is already included in base.js)
const { test, expect } = require('../utils/base.js');
const { Registration } = require('../pages/Registration.js');
const { validUser } = require('./registrationData.json');

// Test case to verify user registration functionality
test('User registers successfully', async ({ homePage, page }) => {
    // Create instance of Registration page object
    const registration = new Registration(page);

    // Navigate to registration page from homepage
    await homePage.goToRegistration();

    // Fill out the registration form with valid user data
    await registration.userRegistration(validUser);

    // Click the Register button to submit the form
    await registration.clickRegisterButton();

    // Assert that registration was successful by checking for Accounts Overview page
    await expect(page.getByText('Accounts Overview')).toBeVisible();
});
