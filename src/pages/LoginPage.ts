import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage{

    // 1. Private Locators
    private readonly emailId : Locator;
    private readonly password : Locator;
    private readonly loginBtn : Locator;
    private readonly forgottenPasswordLink : Locator;
    private readonly loginErrorMessage : Locator;

    // 2. Consturctor of the page class : Initialize the locators :

    constructor(page:Page){
        super(page);
        this.emailId = page.getByRole('textbox', { name: 'E-Mail Address' })
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.forgottenPasswordLink = page.getByRole('link', { name: 'Forgotten Password' }).first();
        this.loginErrorMessage = page.locator('.alert.alert-danger.alert-dismissible');
    }

    // 3. public page actions(methods) : Encapsulation
    async gotoLoginPage(): Promise<void>{
        await this.page.goto('opencart/index.php?route=account/login', {
        waitUntil: 'domcontentloaded'
    });

    await this.emailId.waitFor({ state: 'visible' });
    }
    
    // async getLoginPageTitle():Promise<String>{
    //     return await this.page.title();
    // }

    async isForgottenPwdLinkExist() : Promise<boolean>{
        return await this.forgottenPasswordLink.isVisible();
    }

    // async doLogin(username:string, password:string) : Promise<void>{
    //     console.log(`App User credentials : ${username} - ${password}`);
    //     await this.page.waitForTimeout(3000);
    //     await this.emailId.fill(username, { timeout: 2000 });
    //     await this.password.fill(password, { timeout: 2000 });
    //      await this.page.waitForTimeout(200)
    //     await this.loginBtn.click();    
    //      await this.page.waitForTimeout(2000);
    // }
    async doLogin(username: string, password: string): Promise<void> {

    if (!username || !password) {
        throw new Error('Username or password is missing');
    }

    console.log('Username loaded:', !!username);

    await this.emailId.fill(username);
    await this.password.fill(password);

    await Promise.all([
        this.page.waitForURL('**/route=account/account**'),
        this.loginBtn.click()
    ]);

}

    async isInvalidLoginErorDisplayed() : Promise<boolean> {
        await this.loginErrorMessage.waitFor({state:'visible'});
        return await this.loginErrorMessage.isVisible();
    }
}