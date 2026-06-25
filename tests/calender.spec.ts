import { test, expect } from '@playwright/test';



test('@smoke calendar', async ({ page }) => {

    await page.goto('https://selenium.qabible.in/date-picker.php');

    await page.locator("#single-input-field").click();

    const calendarTable = page.locator("//table[@class='table-condensed']").first();

    await calendarTable.locator("xpath=.//tbody/tr[1]/td[3]").click();
    await page.locator("#button-one").click();
    const dateText = await page.locator("#message-one").textContent();
console.log(dateText);


});