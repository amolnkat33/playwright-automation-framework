const { test: base, expect } = require('@playwright/test');

exports.custometest = base.extend({

    authicatedpag: async ({ page }, use) => {

        await page.goto(
            'https://eventhub.rahulshettyacademy.com/login/'
        );

        console.log(await page.title());

        
        await page.locator('#email')
            .fill('amolnikat33@gmail.com');

        await page.locator('#password')
            .fill('Daku@123');

        await page.locator("[type='submit']")
            .click();

        await use(page);
    }
});