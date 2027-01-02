import {test, expect} from '../src/fixtures/pagefixtures';


test.beforeEach(async ({loginPage})=>{
    await loginPage.gotoLoginPage();
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
})

test('@smoke Verify the Product Header', async ({homePage, searchResultsPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    expect (await productInfoPage.getProductHeader()).toBe('MacBook Pro');
    // await page.pause();
})
test('@smoke Verify the Product Images Count', async ({homePage, searchResultsPage, productInfoPage}) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    expect (await productInfoPage.getProductImagesCount()).toBe(4);
    // await page.pause();
})

test('@regression Verify the Product Information/Data', async ({homePage, searchResultsPage, productInfoPage }) => {
    await homePage.doSearch('macbook');
    await searchResultsPage.selectProduct('MacBook Pro');
    let actualProductInfoMap = await productInfoPage.getProductInfo();
    console.log('Actual Product Details : ', actualProductInfoMap);

    expect.soft(actualProductInfoMap.get('Product Header')).toBe('MacBook Pro');
    expect.soft(actualProductInfoMap.get('Product Images Count')).toBe(4);

    expect.soft(actualProductInfoMap.get('Brand')).toBe('Apple');
    expect.soft(actualProductInfoMap.get('Product Code')).toBe('Product 18');
    expect.soft(actualProductInfoMap.get('Reward Points')).toBe('800');
    expect.soft(actualProductInfoMap.get('Availability')).toBe('Out Of Stock');

    expect.soft(actualProductInfoMap.get('Product Price')).toBe('$2,000.00');
    expect.soft(actualProductInfoMap.get('External Tax Price')).toBe('$2,000.00');

    // await page.pause();
})
//common featurest test :
test('@smoke App logo exists on Product Page', async ({basePage})=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('@smoke Search box exists on Product Page', async ({basePage})=>{
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})

test('@smoke Cart exists on Product Page', async ({basePage})=>{
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})

test('@smoke Footers exists on Product Page', async ({basePage})=>{
    expect(await basePage.getPageFootersCount()).toBe(16);
})