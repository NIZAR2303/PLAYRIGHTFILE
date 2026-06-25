import { Page , Locator} from '@playwright/test';

class product{
     page:Page;
    sortDropdown1:Locator;
     addToCartButton:Locator;
     shoppingCartLink:Locator;
     checkoutButton1:Locator;



    constructor(page:Page){
        this.page = page;
        this.sortDropdown1 = page.locator('.product_sort_container');
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
        this.checkoutButton1 = page.locator('#checkout');
    }
    async sortProductsByPriceLowToHigh(){
        await this.sortDropdown1.selectOption("lohi");
        
        
    }
    async addToCart(){
        await this.addToCartButton.click();
    }
    async goToCart(){
        await this.shoppingCartLink.click();
    }
    async clickCheckoutButton(){
        await this.checkoutButton1.click();
    }
}

export {product}