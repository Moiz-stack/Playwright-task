const { test: base } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

exports.test = base.extend({
    homePage: async ({ page }, use) => {
        
        const homePage = new HomePage(page);
        await homePage.open()

        // Use the fixture value in the test
        await use(homePage);

        // Clean up code could go here if needed
    },
});

exports.expect = base.expect;
