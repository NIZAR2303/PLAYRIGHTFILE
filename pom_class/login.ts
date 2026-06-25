import { Page , Locator} from '@playwright/test';

class LoginPage {

     page:Page;
     usernameField:Locator;
     passwordField:Locator;
     loginButton:Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameField = page.locator('#user-name');
        this.passwordField = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    async navigateToLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        
    }
    async clickLoginButton() {
        await this.loginButton.click();
    }
}

export { LoginPage }