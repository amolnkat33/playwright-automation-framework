const { test, expect } = require('@playwright/test');


test ('verify ss and visual' ,async ({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    const textBox = page.locator('#displayed-text');

    await expect(textBox).toBeVisible();
    await page.locator('#hide-textbox').click();

    await page.screenshot({path:'screenshot.png',fullPage:true});
    await expect(textBox).toBeHidden();



});