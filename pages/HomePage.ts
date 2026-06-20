import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

async openApplication() {

    await this.page.goto(
        'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );
}

    async clickRegister() {
        await this.click(
            'a[href*="register.htm"]'
        );
    }
}