import { Locator, Page } from "@playwright/test";

export class BasePage{
    protected readonly page:Page;

    // Common locators across all pages
    protected readonly logo:Locator;
    protected readonly searchBox:Locator;
    protected readonly searchIcon:Locator;
    protected readonly footerLinks:Locator;
    protected readonly currency:Locator;
    protected readonly cartButton:Locator;


    constructor(page:Page){
        this.page=page;
        this.logo = page.getByRole('img', { name: 'naveenopencart' });
        this.searchBox = page.getByRole('textbox', { name: 'Search' });
        this.searchIcon = page.locator('div#search button');
        this.currency = page.locator('#form-currency');
        this.cartButton = page.locator('div#cart button');
        this.footerLinks = page.locator('footer a');
    }

    // App Common Featurs / actions : footer links, logo, search

    async isLogoVisible() : Promise<boolean>{
        return this.logo.isVisible();
    }
     async isSearchBoxVisible() : Promise<boolean>{
        return this.searchBox.isVisible();
    }
     async isCuurrencyVisible() : Promise<boolean>{
        return this.currency.isVisible();
    }
     async isCartButtonVisible() : Promise<boolean>{
        return this.cartButton.isVisible();
    }
    async getPageFootersCount() : Promise<number>{
       return this.footerLinks.count();
    }

    async getPageFooters(): Promise<string[]>{
       return await this.footerLinks.allInnerTexts();
    }

    // Page level generic methods
    async getPageTitle() : Promise<string>{
        return await this.page.title();
    }
     getPageCurrentURL() : string{
        return  this.page.url();
    }
    async waitForPageLoad() : Promise<void>{
        await this.page.waitForLoadState('load');
    }
    async takeScreenshot(name:string){
        return await this.page.screenshot({
            fullPage:true,
            path : `reports/screenshot/${name}.png`
        });
    }
}