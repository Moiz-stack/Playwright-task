import { test } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import testData from '../testData.js';
test('User Registration', async ({ page }) => {
  await page.goto('./');
  const registration = new RegistrationPage(page);  
  await registration.navigateToRegister();
const data = testData.registrationData;


  await registration.fillRegistrationForm(data);
  await registration.submitForm();
  testData.username = data.username;

  await registration.verifyRegistrationSuccess(data.username);
});