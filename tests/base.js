import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    // Create HomePage instance
    const homePage = new HomePage(page);

    // Provide it to the test
    await use(homePage);
  },
});
export const { expect } = base;
