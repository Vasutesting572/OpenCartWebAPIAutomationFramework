import {test, expect} from '../src/fixtures/pagefixtures'



test.beforeEach(async ({loginPage}) =>{

    await loginPage.gotoLoginPage();
    // await loginPage.doLogin('vasutesting572@gmail.com', 'Play@123');
    const username = process.env.APP_USERNAME;
    const password = process.env.APP_PASSWORD;

    if (!username || !password) {
        throw new Error('Login credentials are missing');
    }

     await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    
})

test('@smoke home page title test', async ({homePage}) =>{
    let pageTitle = await homePage.getHomePageTitle();
    console.log('Home Page Title : ', pageTitle);
    expect(pageTitle).toBe('My Account');
})

test('@smoke logout link exist test', async ({homePage}) =>{
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})

test('@regression home page headers exist test', async ({homePage}) =>{
    let allHeaders = await homePage.getHomePageHeaders();
    console.log('Home Page Headers : ', allHeaders );
    expect.soft(allHeaders).toHaveLength(4);
    expect.soft(allHeaders).toEqual([
        'My Account',
        'My Orders',
        'My Affiliate Account',
        'Newsletter'
    ]);
});

//common featurest test :
test('@smoke App logo exists on Home Page', async ({basePage})=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('@smoke Search box exists on Home Page', async ({basePage})=>{
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})

test('@smoke Cart exists on Home Page', async ({basePage})=>{
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})

test('@smoke Footers exists on Home Page', async ({basePage})=>{
    expect(await basePage.getPageFootersCount()).toBe(16);
})