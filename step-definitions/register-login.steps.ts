import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { BrowserManager } from '../utils/BrowserManager';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { AccountOverviewPage } from '../pages/AccountOverviewPage';
import { TestData } from '../utils/TestData';

const user = TestData.getUserData();

Given('User opens ParaBank', async function () {

    const page = BrowserManager.getPage();

    const homePage = new HomePage(page);

    await homePage.openApplication();
});

When('User registers new account', async function () {

    const page = BrowserManager.getPage();

    const homePage = new HomePage(page);

    await homePage.clickRegister();

    const registerPage = new RegisterPage(page);

    await registerPage.register(user);
});

Then('Registration should be successful', async function () {

    const page = BrowserManager.getPage();

    await expect(
        page.locator('#rightPanel')
    ).toContainText('Welcome');
});

When('User logs in with registered account', async function () {

    const page = BrowserManager.getPage();

    await page.goto(
        'https://parabank.parasoft.com/parabank/logout.htm'
    );

    const loginPage = new LoginPage(page);

    await loginPage.login(
        user.username,
        user.password
    );
});

Then('User should see account balance', async function () {

    const page = BrowserManager.getPage();

    const accountPage =
      new AccountOverviewPage(page);

    const balance =
      await accountPage.getBalance();

    console.log(
      '================================'
    );

    console.log(
      `Username : ${user.username}`
    );

    console.log(
      `Balance : ${balance}`
    );

    console.log(
      '================================'
    );

    // Screenshot for assessment proof
    await page.screenshot({
        path: `screenshots/ExecutionProof.png`,
        fullPage: true
    });

    expect(balance).not.toBeNull();
});