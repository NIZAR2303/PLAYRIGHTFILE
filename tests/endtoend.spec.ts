import {test,expect} from '@playwright/test'

test('@smoke shopping cart',async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click();

    await page.waitForTimeout(3000)

    const p= page.locator(".product_sort_container");
    await p.selectOption("lohi")
    await expect(p).toHaveValue("lohi")
    await page.locator('//a[@class="shopping_cart_link"]').click();

    await page.locator("#checkout").click();

    await page.locator("#first-name").fill("Muhammed")
    await page.locator("#last-name").fill("Nisar")
    await page.locator("#postal-code").fill("679303");
    await page.locator("#continue").click();
    await page.locator("#finish").click();
    await page.locator("#back-to-products").click();
    

    


});


