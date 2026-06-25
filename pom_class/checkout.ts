import { Page, Locator } from "@playwright/test";

class checkout{
     page:Page;
     firstNameField:Locator;
     lastNameField:Locator;
     postalCodeField:Locator;
     continueButton:Locator;
     finishButton:Locator;
    backtohomeButton:Locator;

    constructor(page:Page){
        this.page = page;
        this.firstNameField = page.locator('#first-name');
        this.lastNameField = page.locator('#last-name');
        this.postalCodeField = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
        this.backtohomeButton = page.locator('#back-to-products');
    }
    async fillCheckoutInformation(firstName:string,lastName:string,postalCode:string){
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.postalCodeField.fill(postalCode);
        
    }
    async clickContinueButton(){
        await this.continueButton.click();
    }
    async finisbutton(){
        await this.finishButton.click();
    }
    async backtohome(){
        await this.backtohomeButton.click();
    }
}

export {checkout}