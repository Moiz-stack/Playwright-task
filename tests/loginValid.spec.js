import { test } from '../tests/base.js';
import { LoginPage } from '../pages/LoginPage.js';
import testData from '../testData.js';

test('Valid login shows welcome message', async ({ page, homePage }) => {
  // Use fixture to navigate to homepage
  await homePage.goto();

  // Use LoginPage for login and verification
  const loginPage = new LoginPage(page);
  await loginPage.login(testData.username, testData.password);
  await loginPage.verifyWelcomeMessage(testData.firstName, testData.lastName);
});
//end of test 