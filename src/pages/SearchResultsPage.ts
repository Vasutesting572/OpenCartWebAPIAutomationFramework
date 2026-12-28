import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SearchResultsPage extends BasePage {
  // private locators
    private readonly searchResults : Locator;


  // constructor of the class to initialize the locators.
  constructor(page:Page){
    super(page);
    this.searchResults = page.locator('.product-layout'); // this is the static locator
  }
  // Page actions

  async getProductSearchResultsCount() : Promise<number>{
    return await this.searchResults.count();
  }
  async selectProduct(productName:string) : Promise<void>{
    console.log('Product Name : ', productName);
    await this.page.getByRole('link', {name: productName}).first().click(); // here product name is the dynamic locator
  }
}
