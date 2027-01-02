import {test, expect} from '../src/fixtures/pagefixtures';
import { CsvHelper } from '../src/utils/CsvHelper';

test.beforeEach(async ({loginPage})=>{
    await loginPage.gotoLoginPage();
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
})

// data provider:
let productData = CsvHelper.readCsv('src/testdata/product.csv')

for(let row of productData){
    test(`@regression Verify search results count - ${row.searchkey} - ${row.productname}`, async ({homePage, searchResultsPage}) => {
    await homePage.doSearch(row.searchkey);
    let actResultCount = await searchResultsPage.getProductSearchResultsCount();
    console.log('Search Results Count is : ', actResultCount);
    expect(actResultCount).toBe(Number(row.resultcount));
})
}
for(let row of productData){
test(`@smoke Verify user is able to land on the Products page - ${row.searchkey} - ${row.productname}`, async ({homePage, searchResultsPage, page})=>{
    await homePage.doSearch(row.searchkey);
    await searchResultsPage.selectProduct(row.productname);
    expect(await page.title()).toBe(row.productname);
    // await page.pause();
})
}

//common featurest test :
test('@smoke App logo exists on Search Page', async ({basePage})=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('@smoke Search box exists on Search Page', async ({basePage})=>{
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})

test('@smoke Cart exists on Search Page', async ({basePage})=>{
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})

test('@smoke Footers exists on Search Page', async ({basePage})=>{
    expect(await basePage.getPageFootersCount()).toBe(16);
})