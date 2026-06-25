import { test, expect } from '@playwright/test';

test('Basic Navigation Example', async ({ page }) => {
  await page.goto("https://www.saucedemo.com/")
    
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click();
    await page.screenshot({path: 'photo/screenshot.png'})
    //Assertion in visual testing
    //toHaveScreenshot-->for the entire page
    //toMatchScreenshot-->most commenly used assertion for screen shot.

    //await expect(await page.screenshot()) .toMatchSnapshot('obsqura.png',{ threshold: 0.2 })

});