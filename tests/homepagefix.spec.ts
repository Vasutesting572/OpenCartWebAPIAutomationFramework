import {test, expect} from '../src/fixtures/pagefixtures'



test.beforeEach(async ({loginPage}) =>{

    loginPage.gotoLoginPage();
    // await loginPage.doLogin('vasutesting572@gmail.com', 'Play@123');
     await loginPage.doLogin(process.env.APP_USERNAME, process.env.APP_PASSWORD);
    
})

test('home page title test', async ({homePage}) =>{
    let pageTitle = await homePage.getHomePageTitle();
    console.log('Home Page Title : ', pageTitle);
    expect(pageTitle).toBe('My Account');
})

test('logout link exist test', async ({homePage}) =>{
    expect(await homePage.isLogoutLinkExist()).toBeTruthy();
})

test('home page headers exist test', async ({homePage}) =>{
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
test('App logo exists on Login Page', async ({basePage})=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('Search box exists on Login Page', async ({basePage})=>{
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})

test('Cart exists on Login Page', async ({basePage})=>{
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})

test('Footers exists on Login Page', async ({basePage})=>{
    expect(await basePage.getPageFootersCount()).toBe(16);
})