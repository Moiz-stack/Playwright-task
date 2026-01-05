const { test, expect } = require('../utils/base');
const loginData = require('./loginData.json');
const { validUser, invalidUser } = loginData;
const { LoginPage } = require('../pages/loginPage.js');

// Test case for successful login with valid credentials
test('user logs in with valid credentials', async ({ homePage, page }) => {
  // Create an instance of the LoginPage
  const loginPage = new LoginPage(page);
  // Perform login with valid user credentials
  await loginPage.login(validUser);
  // await expect(page.getByText('Accounts Overview')).toBeVisible();
});

// Test case for failed login with invalid credentials
test('user logs in with invalid credentials', async ({ homePage, page }) => {
  // Create an instance of the LoginPage
  const loginPage = new LoginPage(page);
  // Attempt login with invalid user credentials
  await loginPage.login(invalidUser);
  // Assert that the error message is displayed
  await expect(
    page.getByText('The username and password could not be verified.')
  ).toBeVisible();
});
