const { test: base , expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage.js');


export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  }

  // loginPage: async ({ page }, use) => {

  //   const loginPage = new LoginPage(page);
  //   await use(loginPage);
  // },
});
 module.exports = { test,expect };
