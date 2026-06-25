import {test, expect} from '@playwright/test';
import { product } from '../pom_class/product';
import { LoginPage } from '../pom_class/login';
import { checkout } from '../pom_class/checkout';

test('End to End Test', async ({page}) => {
    const x = new LoginPage(page);
    await x.navigateToLoginPage();
    await x.login('standard_user', 'secret_sauce');
    await x.clickLoginButton();
    
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    const y = new product(page);
    await y.sortProductsByPriceLowToHigh();
    await page.waitForTimeout(2000);
   
    
    await y.addToCart();
await page.waitForTimeout(2000);
    await y.goToCart();
    await page.waitForTimeout(2000);
    await y.clickCheckoutButton();
    await page.waitForTimeout(2000);
    

    const z = new checkout(page);
    await z.fillCheckoutInformation('Muhammed', 'Nisar', '679303');
    await page.waitForTimeout(2000);
    
    await z.clickContinueButton();
   await page.waitForTimeout(2000);
   await page.waitForTimeout(2000);
    await z.finisbutton();
    await page.waitForTimeout(2000);
    await z.backtohome();   
     
    


    
    

   
    




});
