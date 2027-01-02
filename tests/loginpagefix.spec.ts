import { log, meta, testData } from 'reporting-labs';
import {test, expect} from '../src/fixtures/pagefixtures';
import {CsvHelper} from '../src/utils/CsvHelper';
import {ExcelHelper} from '../src/utils/ExcelHelper';
import {JsonHelper} from '../src/utils/JsonHelper';
import * as allure  from 'allure-js-commons'


test.beforeEach(async ({loginPage}) => {
    await loginPage.gotoLoginPage();
})

//AAA - Arrange - to act -- Assert
test('@smoke login page title test', async ({loginPage}) =>{
    meta({priority:'P1',severity:'minor', owner:'Srinivas',story:'US101', epic:'ep300', feature:'F30',issue:'bug34'});
    // let pageTitle = await loginPage.getLoginPageTitle();
    let pageTitle = await loginPage.getPageTitle();
    console.log('Login Page title : ' + pageTitle);
    await log('Login Page title : ' + pageTitle);
    expect(pageTitle).toBe('Account Login');
})
test('@regression fogot password link exist test', async ({loginPage}) =>{
meta({priority:'P1',severity:'critical', owner:'shiva',story:'US102', epic:'ep301', feature:'F31',issue:'bug35'});
    expect(await loginPage.isForgottenPwdLinkExist()).toBeTruthy();
})

test('@regression User is able to login to app with valid credentials', async ({loginPage, homePage}) =>{

    meta({priority:'P1',severity:'blocker', owner:'Radhika',story:'US102', epic:'ep301', feature:'F31',issue:'bug35'});
    await testData(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);

    await allure.suite("Login Tests");
    await allure.severity("critical");
    await allure.feature("Authentication");
    await allure.story("Valid Login");
    await allure.description("Verify user can login with valid credentials");
    await allure.step("Login with valid creds", async () => {
    await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    });

    await allure.step("Verify logout link is visible", async () => {
        expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    });

    await allure.step("Verify home page title is visible", async () => {
        expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
    });
    // await loginPage.doLogin('vasutesting572@gmail.com', 'Play@123');
    // await loginPage.doLogin(process.env.APP_USERNAME!, process.env.APP_PASSWORD!);
    // expect.soft(await homePage.isLogoutLinkExist()).toBeTruthy();
    // expect.soft(await homePage.getHomePageTitle()).toBe('My Account');
})
//DD_0: using test data from fixtures: sequence run
test(`@regression login to app with invalid credentials with fixture data`, async ({ loginPage, testData }) => {
    for (let row of testData) {
        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErorDisplayed()).toBeTruthy();

    }
});
//pros:
// light weight, easy to maintain/read, 3rd party lib, no license, csv files also called as flat files, fs object, good for large set of test data
//DD_1: read csv data directly from the .csv file and loop the test method row wise
let testCsvData = CsvHelper.readCsv('src/testdata/logindata.csv');
for(let row of testCsvData){
    test(`@regression Login to app with invalid credentials with csv data - ${row.username} - ${row.password}`, async ({loginPage, homePage}) =>{

    meta({priority:'P2',severity:'major', owner:'Neelima',story:'US103', epic:'ep302', feature:'F32',issue:'bug35'});
    await testData(testCsvData, 'Invalid Login Data');

    await loginPage.doLogin(row.username, row.password);
    expect(await loginPage.isInvalidLoginErorDisplayed()).toBeTruthy();
    });
};
//cons:
//1. maintenance
//2. MS Licenses
//DD_2: read xlsx data directly from the excel file and loop the test method row wise
let testExcelData = ExcelHelper.readExcel('src/testdata/opencarttestdata.xlsx', 'login');
for(let row of testExcelData){
    test(`@regression Login to app with invalid credentials with excel data - ${row.username} - ${row.password}`, async ({loginPage, homePage}) =>{

        meta({priority:'P2',severity:'major', owner:'Neelima',story:'US103', epic:'ep302', feature:'F32',issue:'bug35'});
        await testData(testExcelData, 'Invalid Login Data');

        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErorDisplayed()).toBeTruthy();
    });
};
//Pros:
//1. inbuilt method: parse method or stringfy method, lightweight, smaller data source
//DD_3: read json data directly from the json file and loop the test method row wise
let testJsonData = JsonHelper.readJson('src/testdata/logindata.json');
for(let row of testJsonData){
    test(`@regression Login to app with invalid credentials with json data - ${row.username} - ${row.password}`, async ({loginPage, homePage}) =>{

        meta({priority:'P2',severity:'major', owner:'Neelima',story:'US103', epic:'ep302', feature:'F32',issue:'bug35'});
        await testData(testJsonData, 'Invalid Login Data');

        await loginPage.doLogin(row.username, row.password);
        expect(await loginPage.isInvalidLoginErorDisplayed()).toBeTruthy();
    });
};

//common featurest test :
test('@smoke App logo exists on Login Page', async ({basePage})=>{
    expect(await basePage.isLogoVisible()).toBeTruthy();
})

test('@smoke Search box exists on Login Page', async ({basePage})=>{
    expect(await basePage.isSearchBoxVisible()).toBeTruthy();
})

test('@smoke Cart exists on Login Page', async ({basePage})=>{
    expect(await basePage.isCartButtonVisible()).toBeTruthy();
})

test('@smoke Footers exists on Login Page', async ({basePage})=>{
    expect(await basePage.getPageFootersCount()).toBe(16);
})