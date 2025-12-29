const { expect } = require('@playwright/test');

exports.HomePage = class HomePage {

    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('input[name="username"]');    
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.getByRole('button', { name: 'Log In' });
        this.registerLink = page.locator('a', { hasText: 'Register' });
        
    }

    async open() {
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',{ timeout: 15000 });
    }

    async gotoRegistrationPage(){
        await this.registerLink.click();
    }

    async login(user) {
        await this.usernameInput.fill(user.username);
        await this.passwordInput.fill(user.password);
        await this.loginButton.click();
    }

    

};
