const { test, expect } = require('@playwright/test');
const { PageObjectManager } = require('../pageObjects/PageManger');

const testData = JSON.parse(JSON.stringify(require("../utiles/placeorderTestData.json")));

test.only('Verify the product title', async ({ page }) => {

    const username = testData.username;
    const password = testData.password;

    const pageObjectManager = new PageObjectManager(page);

    const loginPage = pageObjectManager.getLoginPage();

    await loginPage.goto();
    await loginPage.validLogin(username, password);

    await page.waitForLoadState('networkidle');

    const titles = await page.locator(".card-body b").allTextContents();

    console.log("All Titles => ", titles);

});