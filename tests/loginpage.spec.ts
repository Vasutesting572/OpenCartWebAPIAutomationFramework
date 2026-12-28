import {test, expect} from '@playwright/test';
import {LoginPage} from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';
let loginPage:LoginPage;
let homePage: HomePage;

test.beforeEach(async ({page}) =>{
    loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    homePage = new HomePage(page);
})
//AAA - Arrange - to act -- Assert
test.skip('login page title test', async ({}) =>{

    let pageTitle = await loginPage.getLoginPageTitle();
    console.log('Login Page title : ' + pageTitle);
    expect(pageTitle).toBe('Account Login');
})
test.skip('fogot password link exist test', async ({}) =>{

    expect(await loginPage.isForgottenPwdLinkExist()).toBeTruthy();
})

test.skip('User is able to login to app test', async ({}) =>{

    await loginPage.doLogin('vasutesting572@gmail.com', 'Play@123');
    expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
})
// https://martinfowler.com/bliki/PageObject.html
/*
with out hooks
===============
test('login page title test', async ({page}) =>{
    loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    let pageTitle = await loginPage.getLoginPageTitle();
    console.log('Login Page title : ' + pageTitle);
    expect(pageTitle).toBe('Account Login');
})
test('fogot password link exist test', async ({page}) =>{
    loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    expect(await loginPage.isForgottenPwdLinkExist()).toBeTruthy();
})

test('User is able to login to app test', async ({page}) =>{
    loginPage = new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.doLogin('vasutesting572@gmail.com', 'Play@123')
})
    */