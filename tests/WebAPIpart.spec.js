const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('./utiles/APIUtils');

let token;

test.beforeAll(async () => {

    const apiContext = await request.newContext();

    const loginPayload = {
        userEmail: "amolnikat33@gmail.com",
        userPassword: "Daku@123"
    };

    const apiUtils = new APIUtils(apiContext, loginPayload);

    token = await apiUtils.getToken();

    console.log("Token =>", token);
});

test('Verify the UI Controls', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto(
        'https://rahulshettyacademy.com/client/#/dashboard'
    );

    const titles = await page.locator('.card-body b')
        .allTextContents();

    console.log(titles);

    await page.locator('#sidebar')
        .getByText('fashion')
        .first()
        .click();
});