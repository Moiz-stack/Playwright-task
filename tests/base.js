const { test: base } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { DashboardPage } = require('../pages/DashboardPage');
const user = require('../tests/login/users.json');

exports.test = base.extend({
    homePage: async ({ page }, use) => {
        
        const homePage = new HomePage(page);
        await homePage.open()

        await use(homePage);

    },

    dashboardPage: async ({ homePage, page }, use) => {
    // 🔑 Login using homePage fixture
    await homePage.login(user.validUser);

    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  }
});

exports.expect = base.expect;
